// The latest posts from a Behold JSON feed, newest first. The free plan allows
// 1,200 views a month and updates once a day, so check only every six hours.
export async function getPosts(feed) {
  try {
    const response = await fetch(feed, { next: { revalidate: 6 * 60 * 60 } })
    if (!response.ok) throw new Error(`Behold answered ${response.status}`)
    const { posts } = await response.json()
    return posts.slice(0, 6).map(({ id, permalink, sizes, altText, prunedCaption }) => ({
      id,
      href: permalink,
      src: sizes.medium.mediaUrl,
      srcSet: [sizes.small, sizes.medium].map(({ mediaUrl, width }) => `${mediaUrl} ${width}w`).join(', '),
      alt: altText || prunedCaption || 'Film photo on Instagram',
    }))
  } catch (error) {
    // Leave the link to Instagram on the page rather than break it
    console.error('Could not load the Instagram feed:', error)
    return []
  }
}
