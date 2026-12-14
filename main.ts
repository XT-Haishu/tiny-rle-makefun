[x]=(f=require('fs')).readdirSync('/input')
f.writeFileSync(`/output/${x.slice(0,-2)}out`,(''+f.readFileSync('/input/'+x)).replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))