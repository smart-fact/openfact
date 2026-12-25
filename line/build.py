"""Build a self-contained walkthrough from three checked-out device repos."""
import base64, gzip, json, os, subprocess
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
repos=Path(os.environ.get('OPENFACT_REPOS','../..')).resolve()
deps=Path(os.environ.get('NODE_PATH','node_modules')).resolve()
os.environ['NODE_PATH']=str(deps)
subprocess.run([deps/'.bin/esbuild','live.js','--bundle','--minify','--outfile=dist/live.js'],check=True)
paths={'dock':'clipboard-dock/cad/models/dock-3.glb','pico':'tabletop-factory/Pico/cad/models/pico-console.glb','box':'box-station/cad/models/station.glb'}
models={key:base64.b64encode(gzip.compress((repos/('openfact-'+path)).read_bytes(),compresslevel=5,mtime=0)).decode() for key,path in paths.items()}
script=Path('dist/live.js').read_text().replace('</script','<\\/script')
page=Path('template.html').read_text().replace('</html>','')
for path in [deps/'three/LICENSE',Path('Pico-LICENSE.txt')]:
    page+='<!--'+path.read_text()+'-->'
Path('dist/index.html').write_text(page+'<script>const models='+json.dumps(models)+'</script><script>'+script+'</script></html>')
