'use client'

import { useEffect, useRef, useState } from 'react'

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
        {tabs.map(({ id, label }) => (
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
