#!/usr/bin/env python3
"""Vérifie le contenu puis joue tout le parcours : test_course.py index.html"""
import pathlib, sys
from playwright.sync_api import sync_playwright

url = pathlib.Path(sys.argv[1]).resolve().as_uri()
errors, warnings = [], []
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 400, "height": 800})
    page.on("pageerror", lambda e: errors.append(f"script : {e}"))
    page.goto(url)
    course = page.evaluate("window.COURSE || null")
    if not course:
        sys.exit("ERREUR : course.js ne se charge pas " + "; ".join(errors))
    longest = total = 0
    for lesson in course["lessons"]:
        for n in lesson["notions"]:
            qs, name = n["questions"], f'{lesson["title"]} / {n["name"]}'
            if len(qs) < 3: errors.append(f"{name} : moins de 3 questions")
            if not any(q.get("type") == "cas" for q in qs): warnings.append(f"{name} : aucun mini-cas")
            for q in qs:
                if len(q.get("bad", [])) < 2 or q["good"] in q["bad"] or not q.get("why"):
                    errors.append(f'{name} : question incomplète ({q.get("q")})')
                total += 1
                longest += len(q["good"]) > max(map(len, q["bad"]))
    if total and longest / total > 0.5:
        warnings.append(f"la bonne réponse est la plus longue dans {longest}/{total} questions")
    exam = course.get("exam") or {}
    if not exam.get("qcm") and sum(q["points"] for q in exam.get("questions", [])) != 20:
        warnings.append("l'examen blanc ne totalise pas 20 points")

    recalls = 0
    if not errors:
        for i in range(len(course["lessons"])):
            missed, steps = False, 0
            while not page.evaluate(f"done({i})"):
                good = page.evaluate(f"nextQuestion({i}, state({i}).queue[0]).good")
                recalls += page.evaluate(f"!!state({i}).queue[0].r")
                opts = page.locator(f"#l{i} .opt")
                idx = opts.all_inner_texts().index(good)
                if not missed:
                    idx, missed = (idx + 1) % opts.count(), True
                opts.nth(idx).click()
                page.locator(f"#l{i} .quiz > .btn").click()
                steps += 1
                if steps > 200:
                    errors.append(f"quiz {i+1} impossible à valider"); break
        if page.evaluate("document.querySelector('#exam').classList.contains('locked')"):
            errors.append("l'examen blanc reste bloqué")
        if len(course["lessons"]) > 1 and not recalls:
            errors.append("aucun rappel cumulé")
        page.reload()
        if not page.evaluate("L.every((_, i) => done(i))"): errors.append("progression non conservée")
        if page.evaluate("document.documentElement.scrollWidth > innerWidth"):
            warnings.append("défilement horizontal sur mobile")
    browser.close()

for w in warnings: print("AVERTISSEMENT :", w)
for e in errors: print("ERREUR :", e)
print(f"{len(course['lessons'])} leçons, {total} questions, {recalls} rappels joués")
sys.exit(1 if errors else 0)
