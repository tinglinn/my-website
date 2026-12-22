import { Fragment } from 'react'
import Image from 'next/image'
import Confetti from './components/confetti'
import Tabs from './components/tabs'
import { cat, contact, photo, writing } from './content'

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
        {venue}, {date}{note && <>. <i>{note}</i></>}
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

export default function Home() {
  return (
    <>
      <header className="intro">
        <h1>Ting Lin</h1>
        {photo && (
          <div className="photo">
            <div className="print">
              <Image {...photo} alt={photo.alt} sizes="(max-width: 600px) 160px, 120px" priority />
            </div>
            <Confetti />
          </div>
        )}
        <div className="bio">
          <p>Ting Lin is a writer and engineer based in Oakland, California.</p>
          <p>
            Her poems have appeared in <cite>The Cincinnati Review</cite>, <cite>Michigan
            Quarterly Review</cite>, <cite>Washington Square Review</cite>, <cite>The
            Margins</cite>, and elsewhere. Her essays and criticism can be found in <cite>The
            Nation</cite> and <cite>The Baffler</cite>. She was part of <a
            href="https://chaoya.ng">Chaoyang Trap</a> (2021–2023), an experimental
            newsletter about the Chinese internet.
          </p>
          <p>
            She graduated from Stanford University with a B.A. in linguistics and an M.S. in
            computer science.
          </p>
        </div>
      </header>

      <Tabs
        label="Selected writing and contact"
        tabs={[
          { id: 'writing', label: 'Selected Writing', content: <Writing /> },
          { id: 'contact', label: 'Contact', content: <Contact /> },
        ]}
      />

      {cat && (
        <figure className="cat">
          <Image src={cat.src} width={cat.width} height={cat.height} alt={cat.alt} sizes="(max-width: 600px) 84px, 120px" />
          <figcaption>
            {cat.caption}
            <svg className="star" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.9 1.8C13.4 4.3 14.4 6.6 15.3 8.9 17.7 8.7 20.2 8.8 22.8 8.3 20.9 10.4 18.7 12 16.6 13.9 17.6 16.4 18.9 18.9 19.3 21.9 16.9 20.6 14.7 18.7 12.3 17.4 9.9 18.9 7.8 21 4.9 22.4 5.6 19.6 6.9 17.2 7.4 14.6 5.4 12.9 3 11.7 1.2 9.6 3.9 9.4 6.5 9.5 9.2 9 10.6 6.7 11.5 4.1 12.9 1.8Z" />
            </svg>
          </figcaption>
        </figure>
      )}
    </>
  )
}
