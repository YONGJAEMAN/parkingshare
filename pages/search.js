import Link from 'next/link'
import {useState} from 'react'

const FAKE_SPOTS = [
  {id:1,title:'Downtown Driveway (Queen St)',price:5,desc:'Secure driveway, 2min to Britomart',lat:-36.8485,lng:174.7633},
  {id:2,title:'Underground Spot (Victoria St)',price:6,desc:'Covered, easy access',lat:-36.8470,lng:174.7639},
]

function generateHourlySlots(startDate){
  const slots = []
  const base = new Date(startDate)
  for(let i=0;i<6;i++){
    const s = new Date(base.getTime()+i*60*60*1000)
    const e = new Date(s.getTime()+60*60*1000)
    const pad = (n)=>n.toString().padStart(2,'0')
    slots.push({label:`${pad(s.getHours())}:00 - ${pad(e.getHours())}:00`, start:s.toISOString(), end:e.toISOString()})
  }
  return slots
}

export default function Search(){
  const [address,setAddress] = useState('')
  const [date,setDate] = useState(new Date().toISOString().slice(0,10))
  const [time,setTime] = useState('09:00')
  const [filterResults,setFilterResults] = useState(FAKE_SPOTS)
  const [selectedDuration,setSelectedDuration] = useState('hour')

  const handleSearch = (e)=>{
    e && e.preventDefault()
    const q = address.trim().toLowerCase()
    if(!q){ setFilterResults(FAKE_SPOTS); return }
    const res = FAKE_SPOTS.filter(s=> (s.title+s.desc).toLowerCase().includes(q))
    setFilterResults(res.length?res:FAKE_SPOTS)
  }

  const selectedDateTime = `${date}T${time}`

  return (
    <div>
      <header className="header">
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div className="brand">ParkingShare</div>
          <nav className="nav small">
            <Link href="/">Home</Link>
            <Link href="/host">Host</Link>
          </nav>
        </div>
      </header>

      <div className="container">
        <section className="card">
          <h2 style={{marginTop:0}}>Find parking in Auckland CBD</h2>
          <p className="small">Enter your destination address and pick time to find nearby available spots.</p>

          <form onSubmit={handleSearch} style={{display:'grid',gap:10}}>
            <div className="form-row">
              <label className="small">Destination address</label>
              <input className="input" placeholder="e.g. 123 Queen St, Auckland" value={address} onChange={e=>setAddress(e.target.value)} />
            </div>
            <div style={{display:'flex',gap:8}}>
              <div style={{flex:1}}>
                <label className="small">Date</label>
                <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} />
              </div>
              <div style={{width:120}}>
                <label className="small">Time</label>
                <input className="input" type="time" value={time} onChange={e=>setTime(e.target.value)} />
              </div>
              <div style={{width:140}}>
                <label className="small">Duration</label>
                <select className="input" value={selectedDuration} onChange={e=>setSelectedDuration(e.target.value)}>
                  <option value="hour">1 hour</option>
                  <option value="day">1 day</option>
                  <option value="week">1 week</option>
                  <option value="month">1 month</option>
                </select>
              </div>
            </div>

            <div style={{display:'flex',gap:8}}>
              <button className="button" type="submit">Search</button>
              <button className="button" type="button" style={{background:'#94a3b8'}} onClick={()=>{setAddress('');setFilterResults(FAKE_SPOTS)}}>Clear</button>
            </div>
          </form>

        </section>

        <section className="card" style={{marginTop:12}}>
          <h3 style={{marginTop:0}}>Map & results</h3>
          <div className="map-embed">
            <iframe
              title="Auckland CBD map"
              width="100%"
              height="100%"
              frameBorder="0"
              src="https://www.openstreetmap.org/export/embed.html?bbox=174.75%2C-36.86%2C174.78%2C-36.84&layer=mapnik"
              style={{border:0}}
            />
          </div>

          <div style={{marginTop:12}}>
            {filterResults.map(s=> (
              <div className="list-item" key={s.id}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
                  <div style={{flex:1}}>
                    <strong>{s.title}</strong>
                    <div className="small">{s.desc}</div>
                    <div className="small">Approx distance: ~{Math.round(Math.random()*500)}m</div>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div style={{fontWeight:700}}>NZ${s.price}/hr</div>
                    <div style={{marginTop:8,display:'flex',flexDirection:'column',gap:6}}>
                      {selectedDuration==='hour' && generateHourlySlots(selectedDateTime).map((slot,idx)=>(
                        <Link href={`/spot/${s.id}`} key={idx}><button className="button" style={{padding:'6px 8px',fontSize:13}}>{slot.label}</button></Link>
                      ))}

                      {selectedDuration==='day' && (
                        <Link href={`/spot/${s.id}`}><button className="button" style={{padding:'8px 10px'}}>Reserve for 1 day</button></Link>
                      )}
                      {selectedDuration==='week' && (
                        <Link href={`/spot/${s.id}`}><button className="button" style={{padding:'8px 10px'}}>Reserve for 1 week</button></Link>
                      )}
                      {selectedDuration==='month' && (
                        <Link href={`/spot/${s.id}`}><button className="button" style={{padding:'8px 10px'}}>Reserve for 1 month</button></Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">Pilot · pilot@parkingshare.example</footer>
      </div>
    </div>
  )
}
