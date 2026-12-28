#!/usr/bin/env python3
"""Injeta um defeito por vez no projeto de teste e confere se o validador o encontra."""
import copy, json, subprocess, sys, tempfile
from pathlib import Path
RAIZ = Path(__file__).resolve().parent
VAL = RAIZ.parent / "skills/anime-09-continuidade/scripts/validar_projeto.py"
REG = json.loads((RAIZ / "projeto/registro.json").read_text(encoding="utf-8"))
CENA = json.loads((RAIZ / "projeto/cenas/EP01_C04.json").read_text(encoding="utf-8"))
D, C = "PER-DORA", "PER-CELESTE"

def rodar(cenas, reg):
    with tempfile.TemporaryDirectory() as t:
        t = Path(t); (t / "cenas").mkdir()
        (t / "registro.json").write_text(json.dumps(reg), encoding="utf-8")
        for c in cenas:
            (t / "cenas" / f"{c['id']}.json").write_text(json.dumps(c), encoding="utf-8")
        r = subprocess.run([sys.executable, str(VAL), str(t)], capture_output=True, text=True)
        return r.returncode, r.stdout + r.stderr

def seguinte(c):
    """Cena curta que continua a EP01_C04."""
    n = copy.deepcopy(c); n["id"] = "EP01_C05"; n["estado_inicial"] = copy.deepcopy(c["estado_final"])
    n["planos"] = [copy.deepcopy(c["planos"][1])]; p = n["planos"][0]
    p["id"] = "P01"; p["misterio"] = []; n["duracao_alvo_s"] = 5
    for a in p["animacao"]: a.pop("mao", None); a.pop("objeto", None)
    n["estado_final"] = copy.deepcopy(n["estado_inicial"]); return n

pl = lambda c, n: c["planos"][n - 1]
CASOS = [  # nome, alteração(cena, próxima, registro), trecho esperado
 ("expressão inventada", lambda c, n, r: pl(c, 1)["atuacao"][0].update(expressao_para="TRISTE"), "não existe na ficha"),
 ("salto de expressão", lambda c, n, r: pl(c, 7)["atuacao"][0].update(expressao_de="CONCENTRADA"), "sem 'salto'"),
 ("eixo quebrado", lambda c, n, r: pl(c, 2)["quadro"]["direcao_tela"].update({D: "E"}), "sem justificativa_eixo"),
 ("fala não cabe no plano", lambda c, n, r: pl(c, 7)["dialogo"][1].update(fim_s=9), "vai até 9s"),
 ("fala impraticável", lambda c, n, r: pl(c, 6)["dialogo"][0].update(fim_s=3), "impraticável"),
 ("falas atropeladas", lambda c, n, r: pl(c, 7)["dialogo"][1].update(inicio_s=2), "atropela"),
 ("voz sem corpo em quadro", lambda c, n, r: pl(c, 11)["dialogo"][0].pop("fora_de_quadro"), "sem estar em quadro"),
 ("animação passa do plano", lambda c, n, r: pl(c, 3)["animacao"][2].update(fim_q=200), "plano acaba em"),
 ("som fora do plano", lambda c, n, r: pl(c, 3)["som"]["foley"][0].update(t=8), "fora do plano"),
 ("mão ocupada trabalha", lambda c, n, r: pl(c, 1)["animacao"][0].update(objeto=None), "age com mao_dir vazia"),
 ("objeto em duas mãos", lambda c, n, r: c["estado_inicial"][C].update(mao_esq="OBJ-COTONETE"), "ao mesmo tempo"),
 ("mudança de estado esquecida", lambda c, n, r: pl(c, 10).update(mudancas_estado=[]), "mas os planos levam a"),
 ("objeto largado sem lugar", lambda c, n, r: pl(c, 6)["mudancas_estado"].pop(2), "não diz onde ficou"),
 ("figurino inexistente", lambda c, n, r: c["estado_inicial"][D].update(figurino="F9"), "figurino F9"),
 ("pista não plantada", lambda c, n, r: pl(c, 3).update(misterio=[]), "antes de ter sido plantada"),
 ("música fora do registro", lambda c, n, r: pl(c, 1)["som"].update(musica="MUS-99"), "não está em temas"),
 ("plano sem som", lambda c, n, r: pl(c, 4).update(som={}), "'som.ambiente' não descrito"),
 ("personagem sem atuação", lambda c, n, r: pl(c, 2).update(atuacao=[]), "sem atuação descrita"),
 ("cena sem mudança", lambda c, n, r: c["dramaturgia"].update(valor_saida="confiança"), "nada mudou"),
 ("frase gasta", lambda c, n, r: pl(c, 11)["dialogo"][0].update(fala="Nada será como antes."), "frase gasta"),
 ("direção vaga", lambda c, n, r: pl(c, 1)["arte"].update(luz="luz dramática"), "termo vago"),
 ("numeração com buraco", lambda c, n, r: pl(c, 5).update(id="P06"), "esperado P05"),
 ("xícara muda entre cenas", lambda c, n, r: n["estado_inicial"]["OBJ-XICARA"].update(condicao="vazia"), "sem elipse"),
 ("figurino muda entre cenas", lambda c, n, r: (r["personagens"][D]["figurinos"].append("F2"), n["estado_inicial"][D].update(figurino="F2")), "sem elipse"),
]
falhas = 0
cod, base = rodar([CENA, seguinte(CENA)], REG)
ok = cod == 0 and "AVISOS: 0" in base
print("ok   " if ok else "FALHA", "projeto correto com 2 cenas passa sem alarme falso"); falhas += not ok
for nome, muda, esperado in CASOS:
    c, r = copy.deepcopy(CENA), copy.deepcopy(REG); n = seguinte(c)
    muda(c, n, r); _, s = rodar([c, n], r)
    ok = esperado in s and "Traceback" not in s
    falhas += not ok; print("ok   " if ok else "FALHA", nome)
# elipse explicada não pode gerar erro
c = copy.deepcopy(CENA); n = seguinte(c)
for e in (n["estado_inicial"], n["estado_final"]): e["OBJ-XICARA"]["condicao"] = "vazia"
n["elipse"] = [{"alvo": "OBJ-XICARA", "campo": "condicao", "motivo": "ela bebeu"}]
cod, _ = rodar([c, n], REG); falhas += cod != 0
print("ok   " if cod == 0 else "FALHA", "elipse explicada é aceita")
print(f"\n{len(CASOS) + 2 - falhas} de {len(CASOS) + 2} testes corretos"); sys.exit(bool(falhas))
