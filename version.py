# Vor jedem Hochladen ausführen: hängt an jede Datei in index.html ihren Fingerabdruck.
# Nach einem Update laden die Handys dadurch nie alte und neue Dateien gemischt.
import re,hashlib,os,time
os.chdir(os.path.dirname(os.path.abspath(__file__)))
s=open('index.html',encoding='utf8').read()
s=re.sub(r'(src|href)="((?:js/|style|klub)[^"?]*)(?:\?v=\w+)?"',lambda m:'%s="%s?v=%s"'%(m[1],m[2],hashlib.sha1(open(m[2],'rb').read()).hexdigest()[:8]),s)
# Fassung als Zeitstempel, nur neu wenn sich etwas geändert hat. Ältere Handys im Raum laden daran erkannt neu
alt=open('index.html',encoding='utf8').read()
if s!=alt:s=re.sub(r'window\.V=\d+','window.V=%d'%time.time(),s)
open('index.html','w',encoding='utf8').write(s)
