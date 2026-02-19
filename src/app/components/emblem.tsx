interface EmblemProps {
  size?: number;
  className?: string;
}

export function Emblem({ size = 300, className = '' }: EmblemProps) {
  return (
    <svg
      viewBox="0 0 300 300"
      width={size}
      height={size}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sky blue circle background */}
      <circle cx="150" cy="150" r="144" fill="#8EC8E8" />

      {/* Bold outer ring */}
      <circle cx="150" cy="150" r="144" fill="none" stroke="#0F2247" strokeWidth="5" />

      {/* Inner text band background */}
      <circle cx="150" cy="150" r="140" fill="none" stroke="#0F2247" strokeWidth="0.5" opacity="0.15" />

      {/* Text path - outer arc */}
      <defs>
        <path
          id="textArcTop"
          d="M 150,150 m -118,0 a 118,118 0 1,1 236,0"
          fill="none"
        />
        <path
          id="textArcBottom"
          d="M 150,150 m 118,0 a 118,118 0 1,1 -236,0"
          fill="none"
        />
      </defs>

      {/* Top arc text: DREAM - BUILD - SHIP */}
      <text
        fill="#0F2247"
        style={{ fontSize: '11px', fontFamily: 'system-ui, -apple-system, sans-serif', fontWeight: 700, letterSpacing: '3.5px' }}
      >
        <textPath href="#textArcTop" startOffset="50%" textAnchor="middle">
          DREAM &bull; BUILD &bull; SHIP
        </textPath>
      </text>

      {/* Bottom arc text: LEAD - LEARN - EVOLVE */}
      <text
        fill="#0F2247"
        style={{ fontSize: '11px', fontFamily: 'system-ui, -apple-system, sans-serif', fontWeight: 700, letterSpacing: '3.5px' }}
      >
        <textPath href="#textArcBottom" startOffset="50%" textAnchor="middle">
          LEAD &bull; LEARN &bull; EVOLVE
        </textPath>
      </text>

      {/* Inner circle */}
      <circle cx="150" cy="150" r="95" fill="#6AABE0" stroke="#0F2247" strokeWidth="2" />

      {/* Waves - abstract curved lines */}
      <path
        d="M 95,185 Q 110,175 125,185 Q 140,195 155,185 Q 170,175 185,185 Q 200,195 215,185"
        fill="none"
        stroke="#0F2247"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M 100,195 Q 115,187 128,195 Q 141,203 155,195 Q 169,187 182,195 Q 195,203 208,195"
        fill="none"
        stroke="#0F2247"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M 108,203 Q 120,197 132,203 Q 144,209 155,203 Q 166,197 178,203 Q 190,209 200,203"
        fill="none"
        stroke="#0F2247"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.3"
      />

      {/* Ship hull */}
      <path
        d="M 120,180 L 130,168 L 180,168 L 185,180 Z"
        fill="#0F2247"
        stroke="#0F2247"
        strokeWidth="1"
      />
      {/* Hull detail line */}
      <line x1="128" y1="174" x2="183" y2="174" stroke="white" strokeWidth="0.8" opacity="0.5" />

      {/* Ship mast */}
      <line x1="150" y1="168" x2="150" y2="100" stroke="#0F2247" strokeWidth="2.5" strokeLinecap="round" />

      {/* Main sail - large triangle */}
      <path
        d="M 150,105 L 150,162 L 178,162 Z"
        fill="white"
        stroke="#0F2247"
        strokeWidth="1.2"
        opacity="0.95"
      />

      {/* Secondary sail - left */}
      <path
        d="M 150,110 L 150,158 L 128,158 Z"
        fill="white"
        stroke="#0F2247"
        strokeWidth="1.2"
        opacity="0.85"
      />

      {/* Sail details - curved lines */}
      <path
        d="M 150,120 Q 162,135 170,155"
        fill="none"
        stroke="#0F2247"
        strokeWidth="0.6"
        opacity="0.3"
      />
      <path
        d="M 150,125 Q 142,138 134,152"
        fill="none"
        stroke="#0F2247"
        strokeWidth="0.6"
        opacity="0.3"
      />

      {/* Flag at top of mast */}
      <path
        d="M 150,100 L 162,96 L 150,92"
        fill="#D4A843"
        stroke="#0F2247"
        strokeWidth="0.8"
      />

      {/* White accent highlights on water */}
      <path
        d="M 112,190 Q 114,189 116,190"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M 190,190 Q 192,189 194,190"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}