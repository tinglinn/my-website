'use client'

import { useEffect, useRef, useState } from 'react'

// Hand-drawn lines for under the selected tab. Each tab gets its own, so that
// they don't look stamped.
const underlines = [
  {
    viewBox: '0 0 146 12',
    path: 'M1.5 5.8C4.1 5.3 11.2 2.9 17.0 3.0C22.8 3.0 29.7 6.2 36.0 6.2C42.3 6.3 48.3 3.1 55.0 3.2C61.7 3.3 69.3 6.6 76.0 6.7C82.7 6.8 88.5 3.6 95.0 3.5C101.5 3.5 109.0 6.3 115.0 6.3C121.0 6.3 126.0 3.9 131.0 3.7C136.0 3.4 142.7 4.7 145.0 5.0L145.0 5.5C142.7 5.4 136.0 4.7 131.0 5.2C126.0 5.6 121.0 8.2 115.0 8.3C109.0 8.4 101.5 5.5 95.0 5.6C88.5 5.8 82.7 9.2 76.0 9.1C69.3 9.0 61.7 5.3 55.0 5.2C48.3 5.1 42.3 8.6 36.0 8.6C29.7 8.5 22.8 5.0 17.0 4.8C11.2 4.7 4.1 7.0 1.5 7.4Q0.5 6.6 1.5 5.8Z',
  },
  {
    viewBox: '0 0 70 12',
    path: 'M1.5 3.6C3.4 4.0 8.8 6.2 13.0 6.1C17.2 6.0 22.2 3.0 27.0 3.0C31.8 3.0 37.2 6.2 42.0 6.2C46.8 6.3 51.5 3.6 56.0 3.4C60.5 3.3 66.7 5.0 68.8 5.3L68.8 5.8C66.7 5.7 60.5 4.7 56.0 5.1C51.5 5.6 46.8 8.6 42.0 8.6C37.2 8.5 31.8 5.0 27.0 5.0C22.2 5.0 17.2 8.3 13.0 8.3C8.8 8.3 3.4 5.7 1.5 5.2Q0.5 4.4 1.5 3.6Z',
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
