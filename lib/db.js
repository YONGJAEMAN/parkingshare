const fs = require('fs')
const path = require('path')
const dbPath = path.join(process.cwd(),'data','db.json')
function ensure(){
  const dir = path.dirname(dbPath)
  if(!fs.existsSync(dir)) fs.mkdirSync(dir,{recursive:true})
  if(!fs.existsSync(dbPath)) fs.writeFileSync(dbPath, JSON.stringify({hosts:[],spots:[],bookings:[]},null,2))
}
function read(){ ensure(); return JSON.parse(fs.readFileSync(dbPath,'utf8')) }
function write(obj){ fs.writeFileSync(dbPath, JSON.stringify(obj,null,2)) }
module.exports = {read,write}
