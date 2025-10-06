import React from 'react'
import { useCompanies } from '../context/CompaniesContext'

export default function Filters() {
  const {
    query,
    setQuery,
    location,
    setLocation,
    industry,
    setIndustry,
    locations,
    industries,
  } = useCompanies()

  return (
    <div className="filters">
      <div className="filter-group">
        <label>Search</label>
        <div className="search">
          <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
            <path fill="currentColor" d="M21 20l-4.35-4.35a7 7 0 10-1.41 1.41L20 21zM5 11a6 6 0 1112 0A6 6 0 015 11z" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search companies, descriptions..."
            aria-label="Search companies"
          />
        </div>
      </div>

      <div className="filter-group">
        <label>Location</label>
        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          {locations.map((l) => (
            <option key={l || 'all'} value={l}>
              {l || 'All'}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Industry</label>
        <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
          {industries.map((i) => (
            <option key={i || 'all'} value={i}>
              {i || 'All'}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
