"""Assemble the static page. A saved star letter carries its own instrument."""
from pathlib import Path
from base64 import b64encode
root = Path(__file__).resolve().parent
src = root / 'src'
def read(name):
    return (src / name).read_text(encoding='utf-8')
def b64(name):
    return b64encode((src / name).read_bytes()).decode('ascii')
def build():
    scenes = ['campus', 'lands', 'memory', 'sky', 'extras', 'garden']
    values = dict(CSS=read('style.css').replace('@@SKY@@', b64('sky.jpg')),
                  AUDIO=read('sound.js'),
                  SCENES='\n'.join(read(s+'.js') for s in scenes),
                  APP=read('app.js').replace('@@WHALE@@', b64('whale.bin'))
                     .replace('@@SHARE@@', read('sharing.js'))
                     .replace('@@DREAMS@@', read('dreams.js')))
    html = read('shell.html')
    for name, body in values.items():
        tag = '@@'+name+'@@'
        assert html.count(tag) == 1
        html = html.replace(tag, body)
    assert '@@' not in html
    (root / 'index.html').write_text(html,encoding='utf-8')
if __name__ == '__main__':
    build()
