from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from urllib.parse import urlsplit, urldefrag
import re, html, json, datetime, collections
paths = [Path("index.html"), *sorted(Path("formacion").glob("*/modulo-*.md"))]
urls = collections.defaultdict(set)
academic = []
for p in paths:
    content = p.read_text(encoding="utf-8")
    for u in re.findall(r'https?://[^\s"\'<>\x60\\]+', content):
        u = urldefrag(html.unescape(u).rstrip(").,;]"))[0]
        h = urlsplit(u).hostname or ""
        if (h in {"fonts.googleapis.com","fonts.gstatic.com"} and urlsplit(u).path in {"","/"}) or h in {"127.0.0.1","localhost","www.w3.org"} or h.endswith(".example") or h in {"example.com","example.org","example.net"} or "${" in u or "minebecerril47-eng" in u:
            continue
        if h:
            urls[u].add(str(p))
    if p.suffix == ".md":
        academic.append({"file":str(p),"spanish_marker":bool(re.search(r"español|spanish",content,re.I)),"english_marker":bool(re.search(r"english|inglés",content,re.I)),"practice_marker":bool(re.search(r"taller|práctica|laboratorio|actividad|practice|exercise|workshop",content,re.I)),"assessment_marker":bool(re.search(r"evaluación|rúbrica|assessment|rubric",content,re.I)),"illustration_marker":bool(re.search(r"disenos/modulo-\d+\.svg",content))})
def check(item):
    u, sources = item
    result={"url":u,"sources":sorted(sources)}
    try:
        with urlopen(Request(u,headers={"User-Agent":"Mozilla/5.0 (compatible; UniversoCreativo link audit)","Accept":"text/html,*/*"}),timeout=10) as r:
            result.update(status=r.status,final_url=r.geturl(),classification="responds" if 200 <= r.status < 400 else "review")
    except HTTPError as e:
        result.update(status=e.code,classification="possibly_missing" if e.code in (404,410) else "restricted_or_error")
    except Exception as e:
        result.update(classification="unconfirmed",error=str(e)[:180])
    return result
with ThreadPoolExecutor(max_workers=12) as pool:
    links=list(pool.map(check,sorted(urls.items())))
report={"timestamp":datetime.datetime.now(datetime.timezone.utc).isoformat(),"academic_structure":academic,"links":links}
Path("auditoria-recursos.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
print("ACADEMIC DOCUMENTS:",len(academic))
print("ACADEMIC STRUCTURE FLAGS:",sum(not all(v for k,v in a.items() if k!="file") for a in academic))
for item in academic:
    missing = [k for k,v in item.items() if k != "file" and not v]
    if missing: print("ACADEMIC FLAG:", item["file"], missing)
print("EXTERNAL URL COUNTS:",dict(collections.Counter(x["classification"] for x in links)))
for x in links:
    if x["classification"]!="responds": print("REVIEW URL:", x["classification"], x.get("status",""), x["url"])
print("HTTP response is not proof of content quality, current vacancies, or legitimacy.")
