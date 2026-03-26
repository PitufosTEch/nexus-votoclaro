'use client'

import Link from 'next/link'
import { useState } from 'react'

const navigation = [
  { name: 'Inicio', href: '/' },
  { name: 'Legisladores', href: '/legisladores' },
  { name: 'Votaciones', href: '/votaciones' },
  { name: 'Analisis IA', href: '/analisis' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold text-gray-900">
          Nexus <span className="text-primary-600">VotoClaro</span>
        </Link>
        <div className="hidden md:flex md:gap-x-8">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href} className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
              {item.name}
            </Link>
          ))}
        </div>
        <button type="button" className="md:hidden rounded-md p-2 text-gray-700" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span className="sr-only">Abrir menu</span>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
      </nav>
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href} className="block py-2 text-sm font-medium text-gray-700 hover:text-primary-600" onClick={() => setMobileMenuOpen(false)}>
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
