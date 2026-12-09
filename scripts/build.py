#!/usr/bin/env python3
"""Assemble course.js et le moteur en une seule page : build.py course.js index.html

GSAP (animations) n'est pas stocké dans le skill : il est téléchargé avec npm à la première
construction, puis gardé dans assets/gsap.min.js. Sans réseau, la page est construite sans animations.
"""
import html, pathlib, re, subprocess, sys, tarfile, tempfile

assets = pathlib.Path(__file__).parent.parent / "assets"


def gsap_source():
    cache = assets / "gsap.min.js"
    if cache.exists():
        return cache.read_text(encoding="utf-8")
    try:
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run(["npm", "pack", "gsap", "--silent"], cwd=tmp, check=True, capture_output=True, timeout=180)
            archive = next(pathlib.Path(tmp).glob("gsap-*.tgz"))
            with tarfile.open(archive) as tar:
                code = tar.extractfile("package/dist/gsap.min.js").read().decode("utf-8")
        try:
            cache.write_text(code, encoding="utf-8")
        except OSError:
            pass  # dossier en lecture seule : on utilise le code sans le garder
        return code
    except Exception as err:
        print("AVERTISSEMENT : GSAP indisponible, page construite sans animations :", err)
        return ""


src, out = map(pathlib.Path, sys.argv[1:3])
course = src.read_text(encoding="utf-8").replace("</script", "<\\/script")
m = re.search(r'\btitle:\s*"([^"]+)"', course)
page = (assets / "page.html").read_text(encoding="utf-8")
page = page.replace("__GSAP__", gsap_source().replace("</script", "<\\/script"))
page = page.replace("__TITLE__", html.escape("Parcours " + (m.group(1) if m else "de révision")))
out.write_text(page.replace("__COURSE__", course), encoding="utf-8")
print("écrit :", out)
