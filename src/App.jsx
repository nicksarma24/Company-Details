import React from 'react'
import { CompaniesProvider } from './context/CompaniesContext'
import CompanyList from './components/CompanyList'
import Filters from './components/Filters'

export default function App() {
  return (
    <CompaniesProvider>
      <div className="app">
        <header className="header">
          <h1>Company Directory</h1>
        </header>
        <main className="container">
          <aside className="sidebar">
            <Filters />
          </aside>
          <section className="content">
            <CompanyList />
          </section>
        </main>
      </div>
    </CompaniesProvider>
  )
}
