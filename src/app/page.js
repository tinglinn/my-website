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
          <div className="cat-photo">
            <Image className="cat-cutout" src={cat.src} width={cat.width} height={cat.height} alt={cat.alt} sizes="(max-width: 600px) 84px, 120px" />
            {cat.frame && <Image className="cat-border" {...cat.frame} alt="" sizes="(max-width: 600px) 154px, 220px" />}
          </div>
          <figcaption>{cat.caption}</figcaption>
        </figure>
      )}
    </>
  )
}
