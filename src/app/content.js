// Everything you are likely to edit lives in this file.

// The taped photo. The file goes in public/images, without its white border, which
// the page draws. To hide the photo, set this to null.
export const photo = { src: '/images/ting.jpg', width: 480, height: 648, alt: 'Ting Lin' }

// The cutout at the bottom of the page. To hide it, set this to null.
export const cat = {
  src: '/images/bean.webp',
  width: 480,
  height: 679,
  alt: 'A tabby cat with a white chest and paws, sitting and looking to one side',
  caption: 'my cat bean',
  // The crayon border drawn around the cutout. It is placed to fit this photo,
  // so a different photo would need a new one. Set to null to hide it.
  frame: { src: '/images/bean-frame.webp', width: 660, height: 810 },
}

// The Photos tab shows the latest posts from this Instagram account. `feed` is
// the address of its JSON feed on behold.so. While it is null, the tab is hidden.
export const instagram = {
  account: 'tinglyfilm',
  feed: null,
}

export const contact = [
  { label: 'Email', text: 'tinglin0708@gmail.com', href: 'mailto:tinglin0708@gmail.com' },
  { label: 'Twitter', text: '@imtootiredfor', href: 'https://twitter.com/imtootiredfor' },
  { label: 'GitHub', text: 'tinglinn', href: 'https://github.com/tinglinn' },
]

// Newest first within each category. Each work has one or more titles; leave
// out href if there is nothing to link to. `book` is set in italics after the
// title.
export const writing = [
  {
    category: 'Poetry',
    works: [
      {
        titles: [{ text: '“America”' }],
        venue: 'Raleigh Review',
        date: 'forthcoming',
      },
      {
        titles: [
          { text: '“The Happiest Place on Earth”', href: 'https://sites.lsa.umich.edu/mqr/current-issue-summer-2026/' },
          { text: '“One Year”', href: 'https://sites.lsa.umich.edu/mqr/current-issue-summer-2026/' },
        ],
        venue: 'Michigan Quarterly Review',
        date: '2026',
      },
      {
        titles: [{ text: '“Piano”', href: 'https://poetrysociety.org/poems/piano' }],
        venue: 'Poetry Society of America',
        date: '2026',
        note: 'Winner of the 2026 Storefront Poem Open Call',
      },
      {
        titles: [{ text: '“Leaving”' }],
        venue: 'Hayden’s Ferry Review',
        date: '2026',
      },
      {
        titles: [
          { text: '“Intention”', href: 'https://www.washingtonsquarereview.com/ting-lin-55' },
          { text: '“Ending”', href: 'https://www.washingtonsquarereview.com/ting-lin-55' },
        ],
        venue: 'Washington Square Review',
        date: '2026',
      },
      {
        titles: [{ text: '“Biology”', href: 'https://www.cincinnatireview.com/micros/biology/' }],
        venue: 'The Cincinnati Review',
        date: '2025',
      },
      {
        titles: [{ text: '“The Foreign Journalist Did Not Have to Write Anything New”', href: 'https://fourwayreview.com/the-foreign-journalist-did-not-have-to-write-anything-new-by-ting-lin/' }],
        venue: 'Four Way Review',
        date: '2024',
      },
      {
        titles: [{ text: '“Another Year”', href: 'https://aaww.org/another-year/' }],
        venue: 'The Margins',
        date: '2024',
      },
    ],
  },
  {
    category: 'Essays & Criticism',
    works: [
      {
        titles: [{ text: 'Review of Zhang Yueran’s', book: 'Women, Seated', href: 'https://www.thenation.com/article/culture/zhang-yueran-women-seated/' }],
        venue: 'The Nation',
        date: '2026',
      },
      {
        titles: [{ text: 'Review of Shuang Xuetao’s', book: 'Hunter', href: 'https://www.thenation.com/article/culture/shuang-xuetao-hunter/' }],
        venue: 'The Nation',
        date: '2025',
      },
      {
        titles: [{ text: 'On Cantopop and being the wrong audience', href: 'http://www.heichimagazine.org/en/articles/995/escaping-real-time-on-cantopop-nostalgia' }],
        venue: 'Heichi Magazine',
        date: '2021',
      },
      {
        titles: [{ text: 'On the first queer bar in Beijing', href: 'https://thebaffler.com/latest/queer-memories-in-beijing-lin-wang' }],
        venue: 'The Baffler',
        date: '2021',
        note: 'NLGJA Excellence in International Coverage, 2022',
      },
      {
        titles: [{ text: 'On returning from gold mountain', href: 'https://www.sixthtone.com/news/1007762/remembering-those-who-returned' }],
        venue: 'Sixth Tone',
        date: '2021',
      },
      {
        titles: [{ text: 'On gender-bending fandoms', href: 'https://chaoya.ng/p/ep2-nisu-luo-xiang' }],
        venue: 'Chaoyang Trap',
        date: '2021',
      },
      {
        titles: [{ text: 'On self-comb women and historical reimagination', href: 'https://www.sixthtone.com/news/1006524' }],
        venue: 'Sixth Tone',
        date: '2020',
      },
    ],
  },
  {
    category: 'Reporting',
    works: [
      {
        titles: [{ text: 'On young Chinese leftists, Soviet music and revolutionary radios', href: 'https://radiichina.com/netease-leftist/' }],
        venue: 'RADII',
        date: '2021',
      },
      {
        titles: [{ text: 'On a viral GitHub archive of gendered violence', href: 'https://supchina.com/2020/12/01/evil-man-github-archive-of-gendered-violence-in-china-goes-viral-on-social-media/' }],
        venue: 'SupChina',
        date: '2020',
      },
      {
        titles: [{ text: 'On a history of lesbian activism', href: 'https://supchina.com/2020/11/12/the-entire-sky-a-brief-history-of-chinas-lesbian-activism/' }],
        venue: 'SupChina',
        date: '2020',
      },
    ],
  },
]
