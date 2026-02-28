import Link from 'next/link'
import {useState} from 'react'
export default function Home(){
  const [tab,setTab] = useState('driver')
  return (
    <div>
      <header className="header">
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div className="brand">ParkingShare</div>
          <nav className="nav small">
            <Link href="/search">Find</Link>
            <Link href="/host">List</Link>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container" style={{paddingTop:20}}>
        {/* Hero */}
        <section className="card" style={{display:'flex',flexDirection:'column',gap:12}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
            <div style={{flex:1}}>
              <h1 style={{margin:0,fontSize:26}}>Reserve parking in Auckland CBD — simple, fast.</h1>
              <p className="small" style={{marginTop:8}}>Find and reserve nearby parking for an hour, a day, or longer. Pilot available now.</p>
              <div style={{marginTop:12,display:'flex',gap:10}}>
                <Link href="/search"><button className="button">Find spots</button></Link>
                <Link href="/host"><button className="button" style={{background:'#06b6d4'}}>List your spot</button></Link>
              </div>
            </div>
            <div style={{width:160,height:100,background:'#eef2ff',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center'}}>
              <div className="small">Map preview</div>
            </div>
          </div>

          <div style={{display:'flex',gap:8}}>
            <button className={`tab-button ${tab==='driver'? 'active':''}`} onClick={()=>setTab('driver')}>I'm a driver</button>
            <button className={`tab-button ${tab==='host'? 'active':''}`} onClick={()=>setTab('host')}>I'm a host</button>
          </div>

          {/* Hero split: prominent panel per role */}
          {tab==='driver' ? (
            <div className="hero-driver card" style={{marginTop:12}}>
              <h2 style={{margin:'0 0 8px 0'}}>Driver — find parking near your destination</h2>
              <p className="small">Quick search, map view, and flexible booking (hour/day/week/month).</p>
              <div style={{marginTop:10}}>
                <Link href="/search"><button className="button">Start searching</button></Link>
              </div>
            </div>
          ) : (
            <div className="hero-host card" style={{marginTop:12}}>
              <h2 style={{margin:'0 0 8px 0'}}>Host — list your parking space</h2>
              <p className="small">Create a listing, set availability and price. Earn from unused space.</p>
              <div style={{marginTop:10}}>
                <Link href="/host"><button className="button" style={{background:'#06b6d4'}}>Create listing</button></Link>
              </div>
            </div>
          )
          }

          {/* Compact features */}
          <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:12}}>
            <div style={{flex:'1 1 200px'}}>
              <strong>Quick search</strong>
              <div className="small">Search by address or use the map.</div>
            </div>
            <div style={{flex:'1 1 200px'}}>
              <strong>Flexible booking</strong>
              <div className="small">Hourly, daily, weekly or monthly reservations.</div>
            </div>
            <div style={{flex:'1 1 200px'}}>
              <strong>Safe for hosts</strong>
              <div className="small">Deposit holds and simple payout flow for hosts.</div>
            </div>
          </div>
        </section>

        {/* Reduced content: single compact section for process and CTA */}
        <section className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <h3 style={{margin:0}}>How it works — 3 steps</h3>
            <p className="small" style={{marginTop:6}}>List a spot → Drivers reserve → Host receives payout. Simple confirmation codes at check-in.</p>
          </div>
          <div>
            <Link href="/host"><button className="button">Become a host</button></Link>
          </div>
        </section>

        {/* Compact pilot status + testimonial */}
        <section className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <div className="small">Pilot: targeting 30+ hosts in Auckland CBD.</div>
            <div className="small" style={{marginTop:6}}><em>“Saved me 15 minutes every day”</em> — beta user</div>
          </div>
          <div>
            <Link href="/search"><button className="button">Find a spot</button></Link>
          </div>
        </section>

        <section id="contact" className="card">
          <h4 style={{marginTop:0}}>Contact</h4>
          <p className="small">pilot@parkingshare.example</p>
        </section>

        <footer className="footer">© ParkingShare Pilot — Auckland CBD</footer>
      </main>
    </div>
  )
}
