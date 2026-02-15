import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ThemeContext = createContext()

function getSystemTheme(){
  if(typeof window === 'undefined') return 'light'
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }){
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('alldreamers:theme')
    return saved || getSystemTheme()
  })

  useEffect(() => {
    const el = document.documentElement
    el.setAttribute('data-theme', theme)
    localStorage.setItem('alldreamers:theme', theme)
  }, [theme])

  const value = useMemo(() => ({ theme, setTheme, toggle: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }), [theme])

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
