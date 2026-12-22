'use client'

import { useEffect, useRef, useState } from 'react'

// Hand-drawn lines for under the selected tab. Each tab gets its own, so that
// they don't look stamped.
const underlines = [
  {
    viewBox: '0 0 146 10',
    path: 'M1.4 5.6C15 3.4 33 2.7 52 3.5c17 .7 31 2.6 48 2 16-.5 30-3.3 44.6-3.4-13 2.2-28 5.3-44.4 5.8C83 8.4 69 6.4 52 5.7 34 5 17 5.6 2.2 7.5.5 7.7-.2 5.9 1.4 5.6Z',
  },
  {
    viewBox: '0 0 70 10',
    path: 'M1.3 3.7C10 5.8 20 6 30 4.8 43 3.3 55 2.5 68.8 4.3 56 4.5 44 5.6 31 7.1 20 8.3 9.5 8.1.9 5.5-.1 5.1.2 3.5 1.3 3.7Z',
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
