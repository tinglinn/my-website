// Everything you are likely to edit lives in this file.

// To show a photo, put the file in public/images and set, for example:
// export const photo = { src: '/images/ting.jpg', alt: 'Ting Lin' }
export const photo = null

export const links = [
  { label: 'Games', href: 'https://tinglin.itch.io/' },
  { label: 'Email', href: 'mailto:tinglin0708@gmail.com' },
  { label: 'Twitter', href: 'https://twitter.com/imtootiredfor' },
  { label: 'GitHub', href: 'https://github.com/tinglinn' },
]

// Newest first within each category. Each work has one or more titles; leave
// out href if there is nothing to link to. `book` is set in italics after the
// title.
export const writing = [
  {
    category: 'Poetry',
    works: [
      {
        titles: [{ text: '“The Happiest Place on Earth”' }, { text: '“One Year”' }],
        venue: 'Michigan Quarterly Review',
        date: 'Forthcoming',
      },
      {
        titles: [{ text: '“Piano”', href: 'https://poetrysociety.org/poems/piano' }],
        venue: 'Poetry Society of America',
        date: 'June 2026',
      },
      {
        titles: [{ text: '“Leaving”' }],
        venue: 'Hayden’s Ferry Review',
        date: 'June 2026',
      },
      {
        titles: [
          { text: '“Intention”', href: 'https://www.washingtonsquarereview.com/ting-lin-55' },
          { text: '“Ending”', href: 'https://www.washingtonsquarereview.com/ting-lin-55' },
        ],
        venue: 'Washington Square Review',
        date: 'Spring 2026',
      },
      {
        titles: [{ text: '“Biology”', href: 'https://www.cincinnatireview.com/micros/biology/' }],
        venue: 'The Cincinnati Review',
        date: 'September 2025',
      },
      {
        titles: [{ text: '“The Foreign Journalist Did Not Have to Write Anything New”', href: 'https://fourwayreview.com/the-foreign-journalist-did-not-have-to-write-anything-new-by-ting-lin/' }],
        venue: 'Four Way Review',
        date: 'November 2024',
      },
      {
        titles: [{ text: '“Another Year”', href: 'https://aaww.org/another-year/' }],
        venue: 'The Margins',
        date: 'May 2024',
      },
    ],
  },
  {
    category: 'Essays & Criticism',
    works: [
      {
        titles: [{ text: 'Review of Zhang Yueran’s', book: 'Women, Seated', href: 'https://www.thenation.com/article/culture/zhang-yueran-women-seated/' }],
        venue: 'The Nation',
        date: 'March 2026',
      },
      {
        titles: [{ text: 'Review of Shuang Xuetao’s', book: 'Hunter', href: 'https://www.thenation.com/article/culture/shuang-xuetao-hunter/' }],
        venue: 'The Nation',
        date: 'December 2025',
      },
      {
        titles: [{ text: 'On Cantopop and being the wrong audience', href: 'http://www.heichimagazine.org/en/articles/995/escaping-real-time-on-cantopop-nostalgia' }],
        venue: 'Heichi Magazine',
        date: 'October 2021',
      },
      {
        titles: [{ text: 'On the first queer bar in Beijing', href: 'https://thebaffler.com/latest/queer-memories-in-beijing-lin-wang' }],
        venue: 'The Baffler',
        date: 'August 2021',
        note: 'NLGJA Excellence in International Coverage, 2022',
      },
      {
        titles: [{ text: 'On returning from gold mountain', href: 'https://www.sixthtone.com/news/1007762/remembering-those-who-returned' }],
        venue: 'Sixth Tone',
        date: 'June 2021',
      },
      {
        titles: [{ text: 'On gender-bending fandoms', href: 'https://chaoyangtrap.house/male-idol-female-lover/' }],
        venue: 'Chaoyang Trap',
        date: 'February 2021',
      },
      {
        titles: [{ text: 'On self-comb women and historical reimagination', href: 'https://www.sixthtone.com/news/1006524' }],
        venue: 'Sixth Tone',
        date: 'December 2020',
      },
    ],
  },
  {
    category: 'Reporting',
    works: [
      {
        titles: [{ text: 'On young Chinese leftists, Soviet music and revolutionary radios', href: 'https://radiichina.com/netease-leftist/' }],
        venue: 'RADII',
        date: 'January 2021',
      },
      {
        titles: [{ text: 'On a viral GitHub archive of gendered violence', href: 'https://supchina.com/2020/12/01/evil-man-github-archive-of-gendered-violence-in-china-goes-viral-on-social-media/' }],
        venue: 'SupChina',
        date: 'December 2020',
      },
      {
        titles: [{ text: 'On a history of lesbian activism', href: 'https://supchina.com/2020/11/12/the-entire-sky-a-brief-history-of-chinas-lesbian-activism/' }],
        venue: 'SupChina',
        date: 'November 2020',
      },
    ],
  },
  {
    category: 'Zines',
    works: [
      {
        titles: [{ text: 'On memory, responsibility and 1989', href: 'https://drive.google.com/file/d/17AgewwmA6mgE5tMbDf3xL9omo8lRJrkO/view?usp=sharing' }],
        venue: '__ Generation',
        date: 'June 2022',
      },
    ],
  },
]
