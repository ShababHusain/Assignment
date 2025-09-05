export default function SchoolCard({ school }){
  return (
    <div className="card">
      <img src={school.image || '/placeholder.png'} alt={school.name} />
      <div className="p">
        <h3 style={{margin:0}}>{school.name}</h3>
        <p style={{margin:'6px 0 0', opacity:0.8}}>{school.address}</p>
        <p style={{margin:0, opacity:0.75}}>{school.city}</p>
      </div>
    </div>
  )
}
