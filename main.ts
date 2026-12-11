const f=require('fs'),i=f.readdirSync('/input')[0],d=f.readFileSync('/input/'+i,'utf8').split('\n')
d.shift()
f.writeFileSync('/output/'+i.slice(0,-3)+'.out',d.map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
