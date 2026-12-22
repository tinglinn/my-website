import { Fragment } from 'react'
import Image from 'next/image'
import { links, photo, writing } from './content'

function Title({ text, book, href }) {
  const title = <>{text}{book && <> <cite>{book}</cite></>}</>
  return href ? <a href={href}>{title}</a> : title
}

function Work({ titles, kind, venue, date, note }) {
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
        {kind} in {venue}{date && `, ${date}`}{note && `. ${note}`}
      </p>
    </li>
  )
}

export default function Home() {
  return (
    <>
      <header className="intro">
        <div className="bio">
          <h1>Ting Lin</h1>
          <p>Ting Lin is a writer and engineer based in Oakland, California.</p>
          <p>
            Her poems have appeared in <cite>The Cincinnati Review</cite>, <cite>Michigan
            Quarterly Review</cite>, <cite>The Margins</cite> and more. Her essays and criticism
            can be found in <cite>The Nation</cite> and <cite>The Baffler</cite>. She was part
            of <a href="https://chaoyangtrap.house/">Chaoyang Trap</a> (2021–2023), an
            experimental newsletter about the Chinese internet.
          </p>
          <p>
            She holds a B.A. in linguistics and an M.S. in computer science from Stanford
            University.
          </p>
        </div>
        {photo && (
          <div className="photo">
            <Image src={photo.src} alt={photo.alt} fill sizes="200px" priority />
          </div>
        )}
        <nav aria-label="Links">
          {links.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}
        </nav>
      </header>

      {writing.map(({ year, works }) => (
        <section className="year" key={year}>
          <h2>{year}</h2>
          <ul>
            {works.map((work) => <Work key={work.titles[0].text} {...work} />)}
          </ul>
        </section>
      ))}
    </>
  )
}
