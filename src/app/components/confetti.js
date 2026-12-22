// Flat confetti stars scattered around the photo. Positions are on a 140 by 206
// box, the size of the taped photo on a computer, and scale with it.
export default function Confetti() {
  return (
    <svg className="confetti" viewBox="0 0 140 206" aria-hidden="true">
      <linearGradient id="cfstar0" x1="0" y1="0.62" x2="1" y2="0.38">
      <stop offset="0" stopColor="#7f90cc"/>
      <stop offset=".5" stopColor="#aab8e8"/>
      <stop offset="1" stopColor="#8d93d0"/></linearGradient>
      <polygon points="-30.42,24.30 -26.43,30.11 -19.52,28.70 -23.81,34.29 -20.34,40.43 -26.98,38.08 -31.75,43.27 -31.56,36.23 -37.98,33.30 -31.22,31.30" fill="url(#cfstar0)"/>
      <polygon points="-28.00,34.00 -20.34,40.43 -26.98,38.08" fill="#fff" opacity="0.28"/>
      <polygon points="-28.00,34.00 -30.42,24.30 -26.43,30.11" fill="#fff" opacity="0.28"/>
      <linearGradient id="cfstar1" x1="0" y1="0.84" x2="1" y2="0.16">
      <stop offset="0" stopColor="#c49cc4"/>
      <stop offset=".5" stopColor="#e0bcd8"/>
      <stop offset="1" stopColor="#b999cc"/></linearGradient>
      <polygon points="-10.38,42.87 -9.86,49.54 -3.51,51.67 -9.69,54.23 -9.75,60.93 -14.10,55.84 -20.49,57.85 -16.99,52.14 -20.88,46.69 -14.36,48.25" fill="url(#cfstar1)"/>
      <polygon points="-13.00,52.00 -3.51,51.67 -9.69,54.23" fill="#fff" opacity="0.28"/>
      <polygon points="-13.00,52.00 -10.38,42.87 -9.86,49.54" fill="#fff" opacity="0.28"/>
      <linearGradient id="cfstar2" x1="0" y1="0.90" x2="1" y2="0.10">
      <stop offset="0" stopColor="#c49cc4"/>
      <stop offset=".5" stopColor="#e0bcd8"/>
      <stop offset="1" stopColor="#b999cc"/></linearGradient>
      <polygon points="145.91,-2.99 145.96,3.00 151.49,5.30 145.81,7.20 145.34,13.17 141.78,8.35 135.95,9.75 139.43,4.88 136.30,-0.23 142.02,1.57" fill="url(#cfstar2)"/>
      <polygon points="143.00,5.00 145.91,-2.99 145.96,3.00" fill="#fff" opacity="0.28"/>
      <polygon points="143.00,5.00 145.34,13.17 141.78,8.35" fill="#fff" opacity="0.28"/>
      <linearGradient id="cfstar3" x1="0" y1="0.47" x2="1" y2="0.53">
      <stop offset="0" stopColor="#c4ab84"/>
      <stop offset=".5" stopColor="#e6d5ae"/>
      <stop offset="1" stopColor="#c6a29e"/></linearGradient>
      <polygon points="143.08,150.22 144.12,157.19 150.95,158.95 144.64,162.10 145.07,169.14 140.13,164.11 133.57,166.69 136.82,160.44 132.34,155.00 139.29,156.16" fill="url(#cfstar3)"/>
      <polygon points="141.00,160.00 150.95,158.95 144.64,162.10" fill="#fff" opacity="0.28"/>
      <polygon points="141.00,160.00 133.57,166.69 136.82,160.44" fill="#fff" opacity="0.28"/>
      <linearGradient id="cfstar4" x1="0" y1="0.54" x2="1" y2="0.46">
      <stop offset="0" stopColor="#9dbab2"/>
      <stop offset=".5" stopColor="#d3ddcc"/>
      <stop offset="1" stopColor="#abadcf"/></linearGradient>
      <polygon points="127.22,169.44 131.17,174.41 137.28,172.71 133.78,178.00 137.28,183.29 131.17,181.59 127.22,186.56 126.94,180.22 121.00,178.00 126.94,175.78" fill="url(#cfstar4)"/>
      <polygon points="130.00,178.00 121.00,178.00 126.94,175.78" fill="#fff" opacity="0.28"/>
      <polygon points="130.00,178.00 137.28,172.71 133.78,178.00" fill="#fff" opacity="0.28"/>
    </svg>
  )
}
