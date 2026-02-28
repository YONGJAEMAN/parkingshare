const {read,write} = require('../../lib/db')
export default function handler(req,res){
  if(req.method==='POST'){
    const {hostId,title,desc,lat,lng,price} = req.body
    const db = read()
    const id = (db.spots.reduce((m,s)=>Math.max(m,s.id||0),0)||0)+1
    const spot = {id,hostId:parseInt(hostId),title,desc,lat:parseFloat(lat),lng:parseFloat(lng),price:parseInt(price)}
    db.spots.push(spot)
    write(db)
    res.status(201).json(spot)
  } else if(req.method==='GET'){
    const db = read()
    res.status(200).json(db.spots)
  } else res.status(405).end()
}
