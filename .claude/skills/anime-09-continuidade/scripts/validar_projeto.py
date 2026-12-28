#!/usr/bin/env python3
"""Confere a continuidade de um projeto do Estúdio (só biblioteca padrão).

Uso:
  python validar_projeto.py PASTA_DO_PROJETO              relatório no terminal
  python validar_projeto.py PASTA_DO_PROJETO --folha DIR  também gera uma folha .md legível por cena

Lê PASTA/registro.json e PASTA/cenas/*.json.
Saída: 0 sem erros, 1 com erros, 2 se não conseguiu ler o projeto.

Ele confere o que é contável. Não julga emoção, beleza nem qualidade do diálogo.
"""
import json
import re
import sys
from pathlib import Path

FALA_ERRO, FALA_AVISO, FALA_LENTA = 3.6, 3.0, 1.0
CADENCIAS = {0, 1, 2, 3, 4}
VAGOS = ["cinematográfic", "épic", "incrível", "impressionante", "de tirar o fôlego",
         "expressão triste", "expressão feliz", "expressão de medo", "movimento fluido",
         "música emocionante", "música tensa", "clima misterioso", "luz dramática", "de forma natural"]
CLICHES = ["você não entende", "não é o que você está pensando", "nada será como antes",
           "tudo vai mudar", "precisamos conversar", "isso é só o começo", "eu sempre soube",
           "não há tempo para explicar", "você não faz ideia", "como você sabe", "confie em mim",
           "existe uma razão para tudo", "juntos somos mais fortes", "o destino"]


class Relatorio:
    def __init__(self):
        self.erros, self.avisos = [], []

    def erro(self, onde, msg):
        self.erros.append((onde, msg))

    def aviso(self, onde, msg):
        self.avisos.append((onde, msg))


def vazio(v):
    return v is None or v == "" or v == [] or v == {}


def numero(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


def conferir_uso_das_maos(plano, antes, depois, onde, rel):
    """A mão que age precisa segurar o que a animação diz (no começo ou no fim do plano)."""
    for a in plano.get("animacao") or []:
        if "mao" not in a:
            continue
        quem, campo = a.get("quem"), "mao_" + str(a["mao"])
        if a["mao"] not in ("dir", "esq"):
            rel.erro(onde, f"mao deve ser 'dir' ou 'esq', não '{a['mao']}'")
            continue
        possiveis = [e.get(quem, {}).get(campo) for e in (antes, depois)]
        if a.get("objeto") not in possiveis:
            rel.erro(onde, f"{quem} age com {campo} {'vazia' if not a.get('objeto') else 'segurando ' + a['objeto']}, "
                           f"mas essa mão está com '{possiveis[0] or 'nada'}'")


def conferir_largados(plano, antes, depois, onde, rel):
    """Objeto que sai de uma mão precisa ir para outra mão ou para um lugar."""
    def nas_maos(e):
        return {c.get(m) for c in e.values() for m in ("mao_dir", "mao_esq") if c.get(m)}
    moveu = {m.get("alvo") for m in plano.get("mudancas_estado") or [] if m.get("campo") == "lugar"}
    for obj in sorted(nas_maos(antes) - nas_maos(depois) - moveu):
        rel.aviso(onde, f"{obj} saiu da mão e não diz onde ficou (mude o campo 'lugar')")


def conferir_plano(cena, plano, onde, reg, rel, exp_atual, dir_anterior, dir_atual):
    fps = reg.get("fps", 24)
    pers = reg.get("personagens", {})
    dur = plano.get("duracao_s")
    if not numero(dur) or dur <= 0:
        rel.erro(onde, "duracao_s ausente ou inválida")
        dur = 0
    em_quadro = plano.get("personagens", [])
    for p in em_quadro:
        if p not in pers:
            rel.erro(onde, f"personagem {p} não está no registro")

    for campo in ("acao", "transicao"):
        if vazio(plano.get(campo)):
            rel.erro(onde, f"'{campo}' não descrito")
    blocos = {"quadro": ("enquadramento", "angulo", "lente", "movimento", "composicao"),
              "arte": ("luz", "cor", "fundo"), "som": ("ambiente", "musica")}
    for bloco, campos in blocos.items():
        dados = plano.get(bloco) or {}
        for c in campos:
            if vazio(dados.get(c)):
                rel.erro(onde, f"'{bloco}.{c}' não descrito")

    # eixo
    quadro = plano.get("quadro") or {}
    for p, d in (quadro.get("direcao_tela") or {}).items():
        if d not in ("E", "D", "C", "X"):
            rel.erro(onde, f"direcao_tela de {p} deve ser E, D, C ou X")
        if {dir_anterior.get(p), d} == {"E", "D"} and vazio(quadro.get("justificativa_eixo")):
            rel.erro(onde, f"{p} inverte de {dir_anterior[p]} para {d} sem justificativa_eixo")
        dir_atual[p] = d
    for p in em_quadro:
        if p not in (quadro.get("direcao_tela") or {}):
            rel.aviso(onde, f"sem direcao_tela para {p}")

    # atuação
    atuam = plano.get("atuacao") or []
    for p in em_quadro:
        if not any(a.get("quem") == p for a in atuam):
            rel.erro(onde, f"{p} está em quadro sem atuação descrita")
    for a in atuam:
        p = a.get("quem")
        validas = pers.get(p, {}).get("expressoes", [])
        for c in ("expressao_de", "expressao_para"):
            if a.get(c) not in validas:
                rel.erro(onde, f"{c} '{a.get(c)}' não existe na ficha de {p}")
        if p in exp_atual and a.get("expressao_de") != exp_atual[p] and vazio(a.get("salto")):
            rel.erro(onde, f"{p} terminou em {exp_atual[p]} e recomeça em {a.get('expressao_de')} sem 'salto'")
        exp_atual[p] = a.get("expressao_para")
        for c in ("gatilho", "corpo", "olhar"):
            if vazio(a.get(c)):
                rel.erro(onde, f"atuação de {p} sem '{c}'")

    # falas
    falas = plano.get("dialogo") or []
    anterior = None
    for f in sorted(falas, key=lambda x: x.get("inicio_s") or 0):
        p, texto = f.get("quem"), f.get("fala") or ""
        if p not in pers:
            rel.erro(onde, f"fala de {p}, que não está no registro")
        if p not in em_quadro and not f.get("fora_de_quadro"):
            rel.erro(onde, f"{p} fala sem estar em quadro (falta fora_de_quadro)")
        for c in ("intencao", "subtexto", "voz"):
            if vazio(f.get(c)):
                rel.erro(onde, f"fala de {p} sem '{c}'")
        ini, fim = f.get("inicio_s"), f.get("fim_s")
        if not numero(ini) or not numero(fim) or fim <= ini:
            rel.erro(onde, f"tempo inválido na fala de {p}")
            continue
        if ini < 0 or fim > dur + 1e-6:
            rel.erro(onde, f"fala de {p} vai até {fim}s, mas o plano tem {dur}s")
        n = len(re.findall(r"\w+(?:-\w+)*", texto))
        ritmo = n / (fim - ini)
        if ritmo > FALA_ERRO:
            rel.erro(onde, f"fala de {p} a {ritmo:.1f} palavras/s: impraticável (precisa de {n/FALA_AVISO:.1f}s)")
        elif ritmo > FALA_AVISO:
            rel.aviso(onde, f"fala de {p} a {ritmo:.1f} palavras/s: só se a pressa for intencional")
        elif ritmo < FALA_LENTA and n > 3:
            rel.aviso(onde, f"fala de {p} a {ritmo:.1f} palavras/s: muito lenta, confirme as pausas")
        if anterior and ini < anterior["fim_s"] - 1e-6 and not f.get("sobreposto"):
            rel.erro(onde, f"fala de {p} atropela a de {anterior['quem']} sem 'sobreposto'")
        if anterior is None or fim > anterior["fim_s"]:
            anterior = f
        for c in CLICHES:
            if c in texto.lower():
                rel.aviso(onde, f"frase gasta na fala de {p}: \"{c}\"")

    # animação
    anim = plano.get("animacao") or []
    if not anim:
        rel.erro(onde, "nenhuma animação descrita (até plano parado precisa dizer o que respira)")
    desenhos = 0
    conhecidos = set(pers) | set(reg.get("objetos", {})) | {"CAMERA", "FUNDO"}
    for a in anim:
        if a.get("quem") not in conhecidos:
            rel.erro(onde, f"animação de '{a.get('quem')}', que não está no registro")
        i, f, cad = a.get("inicio_q"), a.get("fim_q"), a.get("cadencia")
        if vazio(a.get("descricao")):
            rel.erro(onde, f"animação de {a.get('quem')} sem descrição")
        if cad not in CADENCIAS:
            rel.erro(onde, f"cadencia inválida: {cad}")
            continue
        if not numero(i) or not numero(f) or f <= i or i < 0:
            rel.erro(onde, f"quadros inválidos na animação de {a.get('quem')}")
            continue
        if f > round(dur * fps):
            rel.erro(onde, f"animação de {a.get('quem')} vai até o quadro {f}, plano acaba em {round(dur*fps)}")
        if a.get("quem") != "CAMERA":
            desenhos += 1 if cad == 0 else -(-(f - i) // cad)
    for p in em_quadro:
        if not any(a.get("quem") == p for a in anim):
            rel.aviso(onde, f"{p} em quadro sem animação própria: vai parecer recortado do fundo")

    # som
    som = plano.get("som") or {}
    mus = som.get("musica")
    if not vazio(mus) and mus != "SILENCIO" and mus not in reg.get("temas", {}):
        rel.erro(onde, f"música '{mus}' não está em temas (use um MUS-xx ou SILENCIO)")
    for f in som.get("foley") or []:
        if not numero(f.get("t")) or not 0 <= f["t"] <= dur:
            rel.erro(onde, f"foley '{f.get('som')}' em t={f.get('t')} fora do plano de {dur}s")

    # linguagem vaga (falas ficam de fora)
    tecnico = {k: v for k, v in plano.items() if k != "dialogo"}
    texto = json.dumps(tecnico, ensure_ascii=False).lower()
    for v in VAGOS:
        if v in texto:
            rel.aviso(onde, f"termo vago \"{v}…\": troque pelo que se vê ou se ouve")
    return dur, desenhos


def conferir_maos(estado, reg, onde, rel):
    dono = {}
    for alvo, campos in estado.items():
        for mao in ("mao_dir", "mao_esq"):
            obj = campos.get(mao)
            if not obj:
                continue
            if obj not in reg.get("objetos", {}):
                rel.erro(onde, f"{alvo} segura '{obj}', que não está no registro")
            elif reg["objetos"][obj].get("unico") and dono.get(obj, alvo) != alvo:
                rel.erro(onde, f"{obj} está nas mãos de {dono[obj]} e de {alvo} ao mesmo tempo")
            dono[obj] = alvo


def conferir_cena(cena, reg, rel, ultimo, usos):
    cid = cena.get("id", "?")
    for c in ("objetivo", "conflito", "virada", "valor_entrada", "valor_saida"):
        if vazio((cena.get("dramaturgia") or {}).get(c)):
            rel.erro(cid, f"dramaturgia sem '{c}'")
    d = cena.get("dramaturgia") or {}
    if d.get("valor_entrada") and d.get("valor_entrada") == d.get("valor_saida"):
        rel.erro(cid, "a cena termina no mesmo valor em que começou: nada mudou")
    loc = reg.get("locais", {}).get(cena.get("local"))
    if loc is None:
        rel.erro(cid, f"local {cena.get('local')} não está no registro")
    elif cena.get("luz") not in loc.get("luzes", []):
        rel.erro(cid, f"luz {cena.get('luz')} não existe em {cena.get('local')}")

    inicial = cena.get("estado_inicial") or {}
    if not inicial:
        rel.erro(cid, "sem estado_inicial")
    conhecidos = set(reg.get("personagens", {})) | set(reg.get("objetos", {})) | set(reg.get("locais", {}))
    for alvo, campos in inicial.items():
        if alvo not in conhecidos:
            rel.erro(cid, f"estado_inicial cita {alvo}, que não está no registro")
        fig = campos.get("figurino")
        if fig and fig not in reg.get("personagens", {}).get(alvo, {}).get("figurinos", []):
            rel.erro(cid, f"figurino {fig} não existe na ficha de {alvo}")

    # ligação com a cena anterior da mesma linha temporal
    memoria = ultimo.setdefault(cena.get("linha_temporal", "presente"), {})
    elipses = {(e.get("alvo"), e.get("campo")) for e in cena.get("elipse", []) if e.get("motivo")}
    for alvo, campos in inicial.items():
        for campo, valor in campos.items():
            if (alvo, campo) in memoria:
                antes, origem = memoria[(alvo, campo)]
                if antes != valor and (alvo, campo) not in elipses:
                    rel.erro(cid, f"{alvo}.{campo} era '{antes}' em {origem} e agora é '{valor}' sem elipse")

    estado = {a: dict(c) for a, c in inicial.items()}
    conferir_maos(estado, reg, cid, rel)
    total, desenhos, exp, dir_ant, enq = 0, 0, {}, {}, []
    for n, plano in enumerate(cena.get("planos") or [], 1):
        onde = f"{cid}_{plano.get('id')}"
        if plano.get("id") != f"P{n:02d}":
            rel.erro(onde, f"numeração: esperado P{n:02d}")
        dir_atual = {}
        t, q = conferir_plano(cena, plano, onde, reg, rel, exp, dir_ant, dir_atual)
        dir_ant = {**dir_ant, **dir_atual}
        total, desenhos = total + t, desenhos + q
        for p in plano.get("personagens", []):
            if p not in inicial:
                rel.erro(onde, f"{p} aparece, mas não tem estado_inicial na cena")
        antes = {a: dict(c) for a, c in estado.items()}
        for m in plano.get("mudancas_estado") or []:
            alvo, campo = m.get("alvo"), m.get("campo")
            if vazio(m.get("motivo")):
                rel.erro(onde, f"mudança em {alvo}.{campo} sem motivo")
            atual = estado.setdefault(alvo, {}).get(campo)
            if atual != m.get("de"):
                rel.erro(onde, f"{alvo}.{campo} deveria sair de '{m.get('de')}', mas está '{atual}'")
            estado[alvo][campo] = m.get("para")
        conferir_maos(estado, reg, onde, rel)
        conferir_uso_das_maos(plano, antes, estado, onde, rel)
        conferir_largados(plano, antes, estado, onde, rel)
        for u in plano.get("misterio") or []:
            usos.append((onde, u.get("id"), u.get("acao")))
        enq.append((plano.get("quadro") or {}).get("enquadramento"))
        if len(enq) >= 3 and enq[-1] and enq[-1] == enq[-2] == enq[-3]:
            rel.aviso(onde, f"terceiro '{enq[-1]}' seguido")
    if not cena.get("planos"):
        rel.erro(cid, "cena sem planos")

    final = cena.get("estado_final") or {}
    for alvo in sorted(set(final) | set(estado)):
        a, b = estado.get(alvo, {}), final.get(alvo, {})
        for campo in sorted(set(a) | set(b)):
            if a.get(campo) != b.get(campo):
                rel.erro(cid, f"estado_final de {alvo}.{campo} é '{b.get(campo)}', mas os planos levam a '{a.get(campo)}'")
    for alvo, campos in estado.items():
        for campo, valor in campos.items():
            memoria[(alvo, campo)] = (valor, cid)
    alvo_s = cena.get("duracao_alvo_s")
    if numero(alvo_s) and alvo_s > 0 and abs(total - alvo_s) > 0.1 * alvo_s:
        rel.aviso(cid, f"soma dos planos {total:g}s, alvo {alvo_s:g}s (mais de 10% de diferença)")
    return {"id": cid, "planos": len(cena.get("planos") or []), "segundos": total, "desenhos": desenhos}


def conferir_pistas(reg, usos, produzidas, rel):
    pistas = reg.get("pistas", {})
    plantadas = set()
    for onde, pid, acao in usos:
        if pid not in pistas:
            rel.erro(onde, f"{pid} não está no registro")
            continue
        if acao not in ("plantar", "reforcar", "despistar", "pagar"):
            rel.erro(onde, f"ação '{acao}' desconhecida em {pid}")
        if acao == "plantar":
            plantadas.add(pid)
        elif acao in ("reforcar", "pagar") and pid not in plantadas:
            rel.erro(onde, f"{pid}: '{acao}' antes de ter sido plantada")
    feitos = {(pid, acao, onde) for onde, pid, acao in usos}
    for pid, p in pistas.items():
        for acao in ("plantar", "pagar"):
            alvo = p.get(acao)
            if not alvo:
                if acao == "pagar":
                    rel.aviso(pid, "sem local de pagamento planejado")
                continue
            if alvo.rsplit("_", 1)[0] in produzidas and (pid, acao, alvo) not in feitos:
                rel.erro(pid, f"deveria {acao} em {alvo}, mas o plano não faz isso")


def folha(cena, reg):
    """Folha legível da cena para humanos."""
    nome = lambda i: {"CAMERA": "câmera", "FUNDO": "fundo"}.get(i) or reg.get("personagens", {}).get(i, {}).get("nome") or reg.get("objetos", {}).get(i, {}).get("nome") or i
    d = cena.get("dramaturgia", {})
    o = [f"# {cena['id']} · {cena.get('titulo', '')} (v{cena.get('versao', 1)})", "",
         f"**Local:** {reg.get('locais', {}).get(cena.get('local'), {}).get('nome', cena.get('local'))} · "
         f"**Luz:** {cena.get('luz')} · **Hora:** {cena.get('hora', '')}", "",
         f"**Objetivo:** {d.get('objetivo')}  ", f"**Conflito:** {d.get('conflito')}  ",
         f"**Virada:** {d.get('virada')}  ", f"**Valor:** {d.get('valor_entrada')} → {d.get('valor_saida')}", ""]
    t = 0
    for p in cena.get("planos", []):
        q, s, a = p.get("quadro", {}), p.get("som", {}), p.get("arte", {})
        dur = p.get("duracao_s") or 0
        o += [f"## {p.get('id')} · {t:g}s a {t + dur:g}s ({dur:g}s)", "",
              f"**Plano:** {q.get('enquadramento')}, {q.get('angulo')}; lente {q.get('lente')}; câmera {q.get('movimento')}  ",
              f"**Composição:** {q.get('composicao')}  ", f"**Ação:** {p.get('acao')}", ""]
        for x in p.get("atuacao") or []:
            o.append(f"- **Atuação, {nome(x.get('quem'))}:** {x.get('expressao_de')} → {x.get('expressao_para')} "
                     f"({x.get('gatilho')}). {x.get('corpo')}. Olhar: {x.get('olhar')}")
        for x in p.get("animacao") or []:
            cad = "parado" if x.get("cadencia") == 0 else f"1 desenho a cada {x.get('cadencia')}q"
            o.append(f"- **Movimento, {nome(x.get('quem'))}** [{x.get('inicio_q')}–{x.get('fim_q')}q, {cad}]: {x.get('descricao')}")
        for x in p.get("dialogo") or []:
            fora = " (fora de quadro)" if x.get("fora_de_quadro") else ""
            o += ["", f"> **{nome(x.get('quem'))}**{fora} [{x.get('inicio_s'):g}–{x.get('fim_s'):g}s]: “{x.get('fala')}”  ",
                  f"> *Intenção:* {x.get('intencao')} · *Subtexto:* {x.get('subtexto')} · *Voz:* {x.get('voz')}", ""]
        fol = "; ".join(f"{f.get('t'):g}s {f.get('som')}" for f in s.get("foley") or [])
        o += [f"- **Arte:** {a.get('luz')}. Cor: {a.get('cor')}. Fundo: {a.get('fundo')}. Efeitos: {a.get('efeitos') or 'nenhum'}",
              f"- **Som:** {s.get('ambiente')} | Foley: {fol or 'nenhum'} | Música: {s.get('musica')} | {s.get('observacao', '')}",
              f"- **Transição:** {p.get('transicao')}"]
        for m in p.get("mudancas_estado") or []:
            o.append(f"- **Estado:** {nome(m.get('alvo'))}, {m.get('campo')}: {nome(m.get('de')) or 'vazia'} → {nome(m.get('para')) or 'vazia'} ({m.get('motivo')})")
        o.append("")
        t += dur
    return "\n".join(o)


def main(argv):
    if len(argv) < 2 or argv[1] in ("-h", "--help"):
        print(__doc__)
        return 2
    base = Path(argv[1])
    try:
        reg = json.loads((base / "registro.json").read_text(encoding="utf-8"))
        cenas = [json.loads(p.read_text(encoding="utf-8")) for p in sorted((base / "cenas").glob("*.json"))]
    except (OSError, json.JSONDecodeError) as e:
        print(f"Não consegui ler o projeto: {e}")
        return 2
    if not cenas:
        print("Nenhuma cena em cenas/*.json")
        return 2
    cenas.sort(key=lambda c: c.get("id", ""))
    rel, ultimo, usos = Relatorio(), {}, []
    resumo = [conferir_cena(c, reg, rel, ultimo, usos) for c in cenas]
    conferir_pistas(reg, usos, {c.get("id") for c in cenas}, rel)
    for r in resumo:
        media = r["segundos"] / r["planos"] if r["planos"] else 0
        print(f"{r['id']}: {r['planos']} planos, {r['segundos']:g}s, média {media:.1f}s por plano, ~{r['desenhos']} desenhos")
    print(f"\nERROS: {len(rel.erros)}")
    for onde, m in rel.erros:
        print(f"  [{onde}] {m}")
    print(f"AVISOS: {len(rel.avisos)}")
    for onde, m in rel.avisos:
        print(f"  [{onde}] {m}")
    if "--folha" in argv:
        i = argv.index("--folha") + 1
        if i >= len(argv):
            print("Falta a pasta depois de --folha")
            return 2
        dest = Path(argv[i])
        dest.mkdir(parents=True, exist_ok=True)
        for c in cenas:
            (dest / f"{c['id']}.md").write_text(folha(c, reg), encoding="utf-8")
        print(f"\nFolhas gravadas em {dest}")
    return 1 if rel.erros else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
