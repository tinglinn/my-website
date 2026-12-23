import { Fragment } from 'react'
import Image from 'next/image'
import Confetti from './components/confetti'
import Tabs from './components/tabs'
import { cat, contact, instagram, photo, writing } from './content'
import { getPosts } from './instagram'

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
  return (
    <>
      <p className="tab-note">Selected poems, essays, and reporting</p>
      {writing.map(({ category, works }) => (
        <section className="category" key={category}>
          <h2>{category}</h2>
          <ul>
            {works.map((work) => <Work key={work.titles[0].text} {...work} />)}
          </ul>
        </section>
      ))}
    </>
  )
}

function Photos({ account, posts }) {
  return (
    <>
      <p className="tab-note">
        Film photos from <a href={`https://www.instagram.com/${account}/`}>@{account}</a>
      </p>
      <ul className="photos">
        {posts.map(({ id, href, src, srcSet, alt }) => (
          <li key={id}>
            <a href={href}>
              {/* Behold already serves resized copies */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} srcSet={srcSet} sizes="(max-width: 768px) 33vw, 232px" alt={alt} loading="lazy" />
            </a>
          </li>
        ))}
      </ul>
    </>
  )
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

export default async function Home() {
  const posts = instagram.feed ? await getPosts(instagram.feed) : []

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
        label="Writing, photos and contact"
        tabs={[
          { id: 'writing', label: 'Writing', content: <Writing /> },
          ...(instagram.feed
            ? [{ id: 'photos', label: 'Photos', content: <Photos account={instagram.account} posts={posts} /> }]
            : []),
          { id: 'contact', label: 'Contact', content: <Contact /> },
        ]}
      />

      {cat && (
        <figure className="cat">
          <div className="cat-photo">
            <Image className="cat-cutout" src={cat.src} width={cat.width} height={cat.height} alt={cat.alt} sizes="90px" />
            {cat.frame && <Image className="cat-border" {...cat.frame} alt="" sizes="165px" />}
          </div>
          <figcaption>{cat.caption}</figcaption>
        </figure>
      )}
    </>
  )
}
