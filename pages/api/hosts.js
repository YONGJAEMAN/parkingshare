const {read,write} = require('../../lib/db')
export default function handler(req,res){
  if(req.method==='POST'){
    const {name,email,address,pricePerHour} = req.body
    const db = read()
    const id = (db.hosts.reduce((m,h)=>Math.max(m,h.id||0),0)||0)+1
    const host = {id,name,email,address,pricePerHour:parseInt(pricePerHour),spots:[]}
    db.hosts.push(host)
    write(db)
    res.status(201).json(host)
  } else if(req.method==='GET'){
    const db = read()
    res.status(200).json(db.hosts)
  } else res.status(405).end()
}
