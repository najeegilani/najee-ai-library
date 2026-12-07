import json;open('timeline.js','w').write('window.TL='+json.dumps(json.load(open('timeline.json')))+';\n')
