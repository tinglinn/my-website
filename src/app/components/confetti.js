// Flat confetti stars scattered around the photo. Positions are on a 140 by 206
// box, the size of the taped photo on a computer, and scale with it.
export default function Confetti() {
  return (
    <svg className="confetti" viewBox="0 0 140 206" aria-hidden="true">
      <linearGradient id="star0" x1="0.09" y1="0.21" x2="0.91" y2="0.79">
      <stop offset="0.00" stopColor="#a9adb8" />
      <stop offset="0.25" stopColor="#9fb0dc" />
      <stop offset="0.50" stopColor="#e9ecf0" />
      <stop offset="0.75" stopColor="#d3b0d4" />
      <stop offset="1.00" stopColor="#a9adb8" /></linearGradient>
      <polygon points="-30.42,24.30 -26.43,30.11 -19.52,28.70 -23.81,34.29 -20.34,40.43 -26.98,38.08 -31.75,43.27 -31.56,36.23 -37.98,33.30 -31.22,31.30" fill="url(#star0)" />
      <polygon points="-28.00,34.00 -31.75,43.27 -31.56,36.23" fill="#fff" opacity="0.55" />
      <polygon points="-28.00,34.00 -37.98,33.30 -31.22,31.30" fill="#fff" opacity="0.3" />
      <linearGradient id="star1" x1="0.25" y1="0.07" x2="0.75" y2="0.93">
      <stop offset="0.00" stopColor="#d3b0d4" />
      <stop offset="0.25" stopColor="#e9ecf0" />
      <stop offset="0.50" stopColor="#a9adb8" />
      <stop offset="0.75" stopColor="#a8d0c6" />
      <stop offset="1.00" stopColor="#9fb0dc" /></linearGradient>
      <polygon points="-10.38,42.87 -9.86,49.54 -3.51,51.67 -9.69,54.23 -9.75,60.93 -14.10,55.84 -20.49,57.85 -16.99,52.14 -20.88,46.69 -14.36,48.25" fill="url(#star1)" />
      <polygon points="-13.00,52.00 -20.49,57.85 -16.99,52.14" fill="#fff" opacity="0.55" />
      <polygon points="-13.00,52.00 -3.51,51.67 -9.69,54.23" fill="#fff" opacity="0.3" />
      <linearGradient id="star2" x1="0.03" y1="0.33" x2="0.97" y2="0.67">
      <stop offset="0.00" stopColor="#a8d0c6" />
      <stop offset="0.25" stopColor="#a9adb8" />
      <stop offset="0.50" stopColor="#e9ecf0" />
      <stop offset="0.75" stopColor="#9fb0dc" />
      <stop offset="1.00" stopColor="#d3b0d4" /></linearGradient>
      <polygon points="145.91,-2.99 145.96,3.00 151.49,5.30 145.81,7.20 145.34,13.17 141.78,8.35 135.95,9.75 139.43,4.88 136.30,-0.23 142.02,1.57" fill="url(#star2)" />
      <polygon points="143.00,5.00 151.49,5.30 145.81,7.20" fill="#fff" opacity="0.55" />
      <polygon points="143.00,5.00 135.95,9.75 139.43,4.88" fill="#fff" opacity="0.3" />
      <linearGradient id="star3" x1="0.18" y1="0.12" x2="0.82" y2="0.88">
      <stop offset="0.00" stopColor="#a9adb8" />
      <stop offset="0.25" stopColor="#d3b0d4" />
      <stop offset="0.50" stopColor="#e9ecf0" />
      <stop offset="0.75" stopColor="#a8d0c6" />
      <stop offset="1.00" stopColor="#a9adb8" /></linearGradient>
      <polygon points="141.08,156.22 142.12,163.19 148.95,164.95 142.64,168.10 143.07,175.14 138.13,170.11 131.57,172.69 134.82,166.44 130.34,161.00 137.29,162.16" fill="url(#star3)" />
      <polygon points="139.00,166.00 130.34,161.00 137.29,162.16" fill="#fff" opacity="0.55" />
      <polygon points="139.00,166.00 148.95,164.95 142.64,168.10" fill="#fff" opacity="0.3" />
    </svg>
  )
}
