F=require('fs');d=F.readdirSync('/input')+''
F.writeFileSync('/output/'+d.replace(/..$/,'out'),(F.readFileSync('/input/'+d)+'').replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))