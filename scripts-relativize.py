"""Make a copy of the static export that works from any folder (for the private
preview): rewrite root-absolute paths to relative ones. Usage: python3 -I this.py OUT DEST"""
import os, re, shutil, sys
src, dst = sys.argv[1], sys.argv[2]
shutil.rmtree(dst, ignore_errors=True)
shutil.copytree(src, dst)
ROOTS = r"(?:_next/|certs/|charts/|code/|hero/|logos/|og\.jpg|icon\.svg|portrait-bust|resume\.pdf|projects/)"
for r, _, fs in os.walk(dst):
    for f in fs:
        p = os.path.join(r, f)
        rel = os.path.relpath(p, dst)
        if f.endswith(".html"):
            depth = rel.count("/")
            pre = "../" * depth if depth else "./"
            s = open(p, encoding="utf-8").read()
            # page links: /projects/x/ -> projects/x/index.html, / -> index.html
            s = re.sub(r'((?:href=|\\?")\\?")/projects/([a-z-]+)/', lambda m: f'{m.group(1)}{pre}projects/{m.group(2)}/index.html', s)
            s = re.sub(r'(href=\\?"|\\"href\\":\\")/(#[a-z]+)?\\?"', lambda m: f'{m.group(1)}{pre}index.html{m.group(2) or ""}' + ('\\"' if m.group(0).endswith('\\"') else '"'), s)
            s = re.sub(r'(href="|src="|\\")/(' + ROOTS + ')', lambda m: m.group(1) + pre + m.group(2), s)
            s = re.sub(r'(["(,\s])/(' + ROOTS + ')', lambda m: m.group(1) + pre + m.group(2), s)
            s = s.replace("<head>", f'<head><script>window.__ROOT__="{pre}"</script>', 1)
            open(p, "w", encoding="utf-8").write(s)
        elif f.endswith(".js"):
            s = open(p, encoding="utf-8").read()
            n = s.replace('r.p="/_next/"', 'r.p=(window.__ROOT__||"/")+"_next/"')
            n = n.replace('fetch("/code/"', 'fetch((window.__ROOT__||"/")+"code/"')
            n = re.sub(r'"/projects/"', '(window.__ROOT__||"/")+"projects/"', n)
            if n != s: open(p, "w", encoding="utf-8").write(n)
        elif f.endswith(".css"):
            s = open(p, encoding="utf-8").read()
            n = s.replace("url(/_next/static/media/", "url(../media/")
            if n != s: open(p, "w", encoding="utf-8").write(n)
DL = """<script>(function(){var R=window.__ROOT__||"./",blob=null,dl=null;
fetch(R+"resume.pdf").then(function(r){return r.ok?r.blob():null}).then(function(b){blob=b});
if(window.claude&&claude.use){claude.use("downloads").then(function(d){dl=d})}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href$="resume.pdf"]');if(!a)return;
e.preventDefault();var go=function(b){if(dl){dl.save({filename:"Ajaykumar_Arulrajakumar_Resume.pdf",data:b}).catch(function(){})}else{window.open(a.href,"_blank","noopener")}};
if(blob)go(blob);else fetch(R+"resume.pdf").then(function(r){return r.blob()}).then(go)},true)})()</script>"""
for r, _, fs in os.walk(dst):
    for f in fs:
        if f.endswith(".html"):
            p = os.path.join(r, f); t = open(p, encoding="utf-8").read()
            open(p, "w", encoding="utf-8").write(t.replace("</body>", DL + "</body>", 1))
print("ok")

# Artifact hosting reserves names that start with "_": rename them.
os.rename(os.path.join(dst, "_next"), os.path.join(dst, "nx"))
for r, ds, fs in os.walk(dst):
    for f in fs:
        p = os.path.join(r, f)
        if f.startswith("_") and f.endswith(".js"):
            os.rename(p, os.path.join(r, f[1:]))
for junk in ["nx/static/chunks/pages", "nx/static/chunks/app/_not-found", "404", "404.html"]:
    q = os.path.join(dst, junk)
    if os.path.isdir(q): shutil.rmtree(q)
    elif os.path.exists(q): os.remove(q)
for r, _, fs in os.walk(dst):
    for f in fs:
        if f.endswith((".html", ".js", ".css")):
            p = os.path.join(r, f)
            s = open(p, encoding="utf-8").read()
            n = s.replace("_next/", "nx/").replace("/_buildManifest.js", "/buildManifest.js").replace("/_ssgManifest.js", "/ssgManifest.js")
            if n != s: open(p, "w", encoding="utf-8").write(n)
print("renamed")
