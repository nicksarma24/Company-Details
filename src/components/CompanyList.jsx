import React from 'react'
import { useCompanies } from '../context/CompaniesContext'

function CompanyCard({ c }) {
  return (
    <article className="card">
      <h3>{c.name}</h3>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8,marginBottom:8}}>
        <p className="muted" style={{margin:0}}>{c.location}</p>
        <span className="chip">{c.industry}</span>
      </div>
      <p>{c.description}</p>
    </article>
  )
}

export default function CompanyList() {
  const { filtered, loading, error } = useCompanies()

  if (loading) return <div className="state">Loading companies…</div>
  if (error) return <div className="state error">Error: {error}</div>

  if (!filtered.length) return <div className="state">No companies match your filters.</div>

  return (
    <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
      <div className="count">Showing {filtered.length} companies</div>
      <div style={{flex:1,minHeight:0,overflow:'auto'}}>
        <div className="grid">
          {filtered.map((c) => (
            <CompanyCard key={c.id} c={c} />
          ))}
        </div>
      </div>
    </div>
  )
}
