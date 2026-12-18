"""Generate a standalone offline edition from local ES modules and assets."""
from pathlib import Path
import base64,re
def read(file):return Path(file).read_text()
css=read('style.css').replace('titan.ttf','data:font/ttf;base64,'+base64.b64encode(Path('titan.ttf').read_bytes()).decode())
def bundle(match):
 names,path=match.groups()
 return 'const {'+names+'}=(()=>{'+read(path).replace('export ','')+'\nreturn {'+names+'}})();'
script=re.sub(r"import \{(.*?)\} from '(.*?)'",bundle,read('game.js'))
html=read('index.html').replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace('<script type=module src="game.js"></script>','<script type=module>'+script+'</script>')
Path('Cloud-Kick.html').write_text(html+'<!--\n'+read('OFL.txt')+'-->')
