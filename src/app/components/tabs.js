'use client'

import { useEffect, useRef, useState } from 'react'

// Hand-drawn lines for under the selected tab. Each tab gets its own, so that
// they don't look stamped.
const underlines = [
  {
    viewBox: '0 0 146 12',
    path: 'M1.5 3.9C2.8 4.3 5.9 6.8 9.0 6.5C12.1 6.2 14.7 2.7 20.0 2.4C25.3 2.1 36.0 4.6 41.0 4.8C46.0 5.1 46.7 3.4 50.0 4.0C53.3 4.5 57.7 8.4 61.0 8.2C64.3 8.0 65.5 3.5 70.0 2.9C74.5 2.2 82.8 3.5 88.0 4.1C93.2 4.7 97.3 6.6 101.0 6.5C104.7 6.5 107.0 4.0 110.0 3.9C113.0 3.8 113.2 6.0 119.0 5.8C124.8 5.6 140.7 3.0 145.0 2.5L145.0 3.1C140.7 3.8 124.8 7.0 119.0 7.4C113.2 7.8 113.0 5.4 110.0 5.7C107.0 6.0 104.7 9.3 101.0 9.4C97.3 9.6 93.2 7.5 88.0 6.7C82.8 5.9 74.5 3.8 70.0 4.3C65.5 4.9 64.3 9.8 61.0 10.2C57.7 10.5 53.3 6.9 50.0 6.5C46.7 6.0 46.0 8.0 41.0 7.6C36.0 7.1 25.3 3.8 20.0 4.0C14.7 4.2 12.1 8.5 9.0 8.7C5.9 8.9 2.8 5.9 1.5 5.3Q0.5 4.6 1.5 3.9Z',
  },
  {
    viewBox: '0 0 70 12',
    path: 'M1.5 6.1C2.9 5.5 7.4 2.4 10.0 2.5C12.6 2.6 13.2 6.3 17.0 6.5C20.8 6.7 29.0 3.5 33.0 3.6C37.0 3.7 38.5 7.3 41.0 7.2C43.5 7.1 43.4 3.3 48.0 3.0C52.6 2.8 65.3 5.3 68.8 5.8L68.8 6.2C65.3 6.0 52.6 4.1 48.0 4.5C43.4 5.0 43.5 8.9 41.0 9.2C38.5 9.5 37.0 6.4 33.0 6.4C29.0 6.4 20.8 9.4 17.0 9.1C13.2 8.8 12.6 4.6 10.0 4.3C7.4 4.0 2.9 7.0 1.5 7.5Q0.5 6.8 1.5 6.1Z',
  },
]

// tabs: [{ id, label, content }]. The first tab is open by default, and
// adding #id to the address opens that tab directly.
export default function Tabs({ label, tabs }) {
  const [selected, setSelected] = useState(tabs[0].id)
  const buttons = useRef({})

  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1)
      if (tabs.some((tab) => tab.id === id)) setSelected(id)
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [tabs])

  function select(id) {
    setSelected(id)
    window.history.replaceState(window.history.state, '', `#${id}`)
  }

  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const current = tabs.findIndex((tab) => tab.id === selected)
    const next = tabs[(current + step + tabs.length) % tabs.length].id
    select(next)
    buttons.current[next].focus()
  }

  return (
    <>
      <div className="tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map(({ id, label }, index) => (
          <button
            key={id}
            ref={(button) => { buttons.current[id] = button }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-controls={`panel-${id}`}
            aria-selected={selected === id}
            tabIndex={selected === id ? 0 : -1}
            onClick={() => select(id)}
          >
            {label}
            {selected === id && <Underline {...underlines[index % underlines.length]} />}
          </button>
        ))}
      </div>
      {tabs.map(({ id, content }) => (
        <div
          key={id}
          role="tabpanel"
          id={`panel-${id}`}
          aria-labelledby={`tab-${id}`}
          hidden={selected !== id}
        >
          {content}
        </div>
      ))}
    </>
  )
}

function Underline({ viewBox, path }) {
  return (
    <svg className="underline" viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}
