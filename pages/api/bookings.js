const {read,write} = require('../../lib/db')
export default function handler(req,res){
  if(req.method==='POST'){
    const {spotId,start,end} = req.body
    const db = read()
    const id = (db.bookings.reduce((m,b)=>Math.max(m,b.id||0),0)||0)+1
    const booking = {id,spotId:parseInt(spotId),start:new Date(start).toISOString(),end:new Date(end).toISOString(),createdAt:new Date().toISOString()}
    db.bookings.push(booking)
    write(db)
    res.status(201).json(booking)
  } else if(req.method==='GET'){
    const db = read()
    res.status(200).json(db.bookings)
  } else res.status(405).end()
}
