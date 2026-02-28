// Geocode: prefer MAPBOX_TOKEN (if provided), fallback to Nominatim
import fetch from 'node-fetch'
export default async function handler(req,res){
  const q = req.query.q || ''
  if(!q) return res.status(400).json({error:'missing q'})
  const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || process.env.MAPBOX_TOKEN
  try{
    if(MAPBOX_TOKEN){
      const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(q)}.json?access_token=${MAPBOX_TOKEN}&limit=1&country=nz`
      const r = await fetch(url)
      const j = await r.json()
      if(j && j.features && j.features.length>0){
        const f = j.features[0]
        const [lng,lat] = f.center
        return res.status(200).json({lat, lng, display_name: f.place_name})
      }
      return res.status(404).json({error:'not found'})
    } else {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=1&countrycodes=nz`
      const r = await fetch(url,{headers:{'User-Agent':'ParkingShare/1.0'}})
      const j = await r.json()
      if(!j || j.length===0) return res.status(404).json({error:'not found'})
      const {lat,lon,display_name} = j[0]
      res.status(200).json({lat:parseFloat(lat),lng:parseFloat(lon),display_name})
    }
  }catch(e){console.error(e);res.status(500).json({error:'geocode error'})}
}
