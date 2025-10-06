import React, { createContext, useContext, useEffect, useState, useMemo } from 'react'

const CompaniesContext = createContext(null)

export function CompaniesProvider({ children }) {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // filters
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [industry, setIndustry] = useState('')

  useEffect(() => {
    setLoading(true)
    fetch('/data/companies.json')
      .then((r) => {
        if (!r.ok) throw new Error('Network response was not ok')
        return r.json()
      })
      .then((data) => setCompanies(data))
      .catch((err) => setError(err.message || 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  const locations = useMemo(() => {
    const s = new Set(companies.map((c) => c.location).filter(Boolean))
    return ['', ...Array.from(s).sort()]
  }, [companies])

  const industries = useMemo(() => {
    const s = new Set(companies.map((c) => c.industry).filter(Boolean))
    return ['', ...Array.from(s).sort()]
  }, [companies])

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      if (query && !(`${c.name} ${c.description}`.toLowerCase().includes(query.toLowerCase()))) return false
      if (location && c.location !== location) return false
      if (industry && c.industry !== industry) return false
      return true
    })
  }, [companies, query, location, industry])

  return (
    <CompaniesContext.Provider
      value={{
        companies,
        loading,
        error,
        query,
        setQuery,
        location,
        setLocation,
        industry,
        setIndustry,
        filtered,
        locations,
        industries,
      }}
    >
      {children}
    </CompaniesContext.Provider>
  )
}

export function useCompanies() {
  const ctx = useContext(CompaniesContext)
  if (!ctx) throw new Error('useCompanies must be used inside CompaniesProvider')
  return ctx
}
