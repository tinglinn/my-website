import { Fragment } from 'react'
import Image from 'next/image'
import Tabs from './components/tabs'
import { contact, photos, writing } from './content'

function Title({ text, book, href }) {
  const title = <>{text}{book && <> <cite>{book}</cite></>}</>
  return href ? <a href={href}>{title}</a> : title
}

function Work({ titles, venue, date, note }) {
  return (
    <li>
      <p className="title">
        {titles.map((title, i) => (
          <Fragment key={title.text}>
            {i > 0 && ', '}
            <Title {...title} />
          </Fragment>
        ))}
      </p>
      <p className="details">
        {venue}, {date}{note && `. ${note}`}
      </p>
    </li>
  )
}

function Writing() {
  return writing.map(({ category, works }) => (
    <section className="category" key={category}>
      <h2>{category}</h2>
      <ul>
        {works.map((work) => <Work key={work.titles[0].text} {...work} />)}
      </ul>
    </section>
  ))
}

function Contact() {
  return (
    <dl className="contact">
      {contact.map(({ label, text, href }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd><a href={href}>{text}</a></dd>
        </div>
      ))}
    </dl>
  )
}

function PhotoStrip() {
  return (
    <div className="strip">
      <svg className="clip" viewBox="0 0 22 52" aria-hidden="true">
        <path d="M7.4 17C7.1 24 7.5 31 7.3 37.2 7.8 43.2 14.8 43 14.9 36.8 15.1 28 14.3 19 14.7 10.2 14.2 2 3.6 2.3 3.3 10.6 3.7 20 3 31 3.5 40.3 4.3 51 18.9 50.3 18.7 39 18.9 31 18.2 22 18.5 14.5" />
      </svg>
      {photos.map(({ src, alt }) => (
        <Image key={src} src={src} alt={alt} width={480} height={640} sizes="(max-width: 600px) 96px, 88px" priority />
      ))}
    </div>
  )
}

export default function Home() {
  return (
    <>
      <header className="intro">
        <h1>Ting Lin</h1>
        <div className="bio">
          <p>Ting Lin is a writer and engineer based in Oakland, California.</p>
          <p>
            Her poems have appeared in <cite>The Cincinnati Review</cite>, <cite>Michigan
            Quarterly Review</cite>, <cite>Washington Square Review</cite>, <cite>The
            Margins</cite>, and elsewhere. Her essays and criticism can be found in <cite>The
            Nation</cite> and <cite>The Baffler</cite>. She was part of <a
            href="https://chaoyangtrap.house/">Chaoyang Trap</a> (2021–2023), an experimental
            newsletter about the Chinese internet.
          </p>
          <p>
            She graduated from Stanford University with a B.A. in linguistics and an M.S. in
            computer science.
          </p>
        </div>
        {photos.length > 0 && <PhotoStrip />}
      </header>

      <Tabs
        label="Selected writing and contact"
        tabs={[
          { id: 'writing', label: 'Selected Writing', content: <Writing /> },
          { id: 'contact', label: 'Contact', content: <Contact /> },
        ]}
      />
    </>
  )
}
