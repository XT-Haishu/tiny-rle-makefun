[x]=(f=require('fs')).readdirSync('/input')
f.writeFileSync('/output/'+x.slice(0,-2)+'out',(''+f.readFileSync('/input/'+x)).match(/[A-Z]+/g).join`\n`.replace(/([A-Z])\1*/g,(m,c)=>m.length+c))