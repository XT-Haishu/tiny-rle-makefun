let f=require('fs'),[x]=f.readdirSync('/input')
f.writeFileSync('/output/'+x.slice(0,-2)+'out',(''+f.readFileSync('/input/'+x)).match(/[A-Z]+/g).join`\n`.replace(/(.)\1*/g,m=>m.length+m[0]))