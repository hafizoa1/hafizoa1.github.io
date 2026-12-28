// Ludo board: each corner links to a project tab.
const Board = () => {
  return (
      <svg className="board w-full h-auto block" viewBox="-6 -6 622 626" role="img" aria-label="A Ludo board whose four corners name projects: Dispute Resolver, Token scanner, Online Ludo and Energy forecasts">
      <rect x="8" y="12" width="600" height="600" rx="14" fill="#171411" opacity=".28"/>
      <rect width="600" height="600" rx="10" fill="#fff"/>
      <rect x="40" y="280" width="40" height="40" fill="#d92b2b"/>
      <rect x="280" y="40" width="40" height="40" fill="#0f8a4b"/>
      <rect x="520" y="280" width="40" height="40" fill="#ffc21a"/>
      <rect x="280" y="520" width="40" height="40" fill="#1f5fd0"/>
      <rect x="80" y="280" width="40" height="40" fill="#d92b2b"/>
      <rect x="280" y="80" width="40" height="40" fill="#0f8a4b"/>
      <rect x="480" y="280" width="40" height="40" fill="#ffc21a"/>
      <rect x="280" y="480" width="40" height="40" fill="#1f5fd0"/>
      <rect x="120" y="280" width="40" height="40" fill="#d92b2b"/>
      <rect x="280" y="120" width="40" height="40" fill="#0f8a4b"/>
      <rect x="440" y="280" width="40" height="40" fill="#ffc21a"/>
      <rect x="280" y="440" width="40" height="40" fill="#1f5fd0"/>
      <rect x="160" y="280" width="40" height="40" fill="#d92b2b"/>
      <rect x="280" y="160" width="40" height="40" fill="#0f8a4b"/>
      <rect x="400" y="280" width="40" height="40" fill="#ffc21a"/>
      <rect x="280" y="400" width="40" height="40" fill="#1f5fd0"/>
      <rect x="200" y="280" width="40" height="40" fill="#d92b2b"/>
      <rect x="280" y="200" width="40" height="40" fill="#0f8a4b"/>
      <rect x="360" y="280" width="40" height="40" fill="#ffc21a"/>
      <rect x="280" y="360" width="40" height="40" fill="#1f5fd0"/>
      <rect x="40" y="240" width="40" height="40" fill="#d92b2b"/>
      <rect x="320" y="40" width="40" height="40" fill="#0f8a4b"/>
      <rect x="520" y="320" width="40" height="40" fill="#ffc21a"/>
      <rect x="240" y="520" width="40" height="40" fill="#1f5fd0"/>
      <path d="M240 0V240M240 360V600M0 240H240M360 240H600M280 0V240M280 360V600M0 280H240M360 280H600M320 0V240M320 360V600M0 320H240M360 320H600M360 0V240M360 360V600M0 360H240M360 360H600M240 40H360M240 560H360M40 240V360M560 240V360M240 80H360M240 520H360M80 240V360M520 240V360M240 120H360M240 480H360M120 240V360M480 240V360M240 160H360M240 440H360M160 240V360M440 240V360M240 200H360M240 400H360M200 240V360M400 240V360M240 240H360M240 360H360M240 240V360M360 240V360" stroke="#171411" strokeWidth="1.6" fill="none"/>
      <a href="/projects#dispute" className="yard">
      <rect x="0" y="0" width="240" height="240" fill="#d92b2b" stroke="#171411" strokeWidth="1.6"/>
      <rect x="32" y="32" width="176" height="176" rx="10" fill="#fff"/>
      <text x="120" y="113">Dispute</text>
      <text x="120" y="145">Resolver</text>
      </a>
      <a href="/projects#scanner" className="yard">
      <rect x="360" y="0" width="240" height="240" fill="#0f8a4b" stroke="#171411" strokeWidth="1.6"/>
      <rect x="392" y="32" width="176" height="176" rx="10" fill="#fff"/>
      <text x="480" y="113">Token</text>
      <text x="480" y="145">scanner</text>
      </a>
      <a href="/projects#ludo" className="yard">
      <rect x="360" y="360" width="240" height="240" fill="#ffc21a" stroke="#171411" strokeWidth="1.6"/>
      <rect x="392" y="392" width="176" height="176" rx="10" fill="#fff"/>
      <text x="480" y="473">Online</text>
      <text x="480" y="505">Ludo</text>
      </a>
      <a href="/projects#energy" className="yard">
      <rect x="0" y="360" width="240" height="240" fill="#1f5fd0" stroke="#171411" strokeWidth="1.6"/>
      <rect x="32" y="392" width="176" height="176" rx="10" fill="#fff"/>
      <text x="120" y="473">Energy</text>
      <text x="120" y="505">forecasts</text>
      </a>
      <path d="M240 240L300 300L240 360Z" fill="#d92b2b"/>
      <path d="M240 240L300 300L360 240Z" fill="#0f8a4b"/>
      <path d="M360 240L300 300L360 360Z" fill="#ffc21a"/>
      <path d="M240 360L300 300L360 360Z" fill="#1f5fd0"/>
      <path d="M240 240L360 360M360 240L240 360M240 240H360V360H240Z" stroke="#171411" strokeWidth="1.6" fill="none"/>
      <ellipse cx="185" cy="267" rx="17" ry="14" fill="#171411" opacity=".3"/>
      <circle cx="180" cy="260" r="16" fill="#9c1717"/>
      <circle cx="180" cy="256" r="16" fill="#d92b2b" stroke="#171411" strokeWidth="1.6"/>
      <circle cx="176" cy="252" r="5" fill="#fff" opacity=".65"/>
      <ellipse cx="345" cy="147" rx="17" ry="14" fill="#171411" opacity=".3"/>
      <circle cx="340" cy="140" r="16" fill="#075c30"/>
      <circle cx="340" cy="136" r="16" fill="#0f8a4b" stroke="#171411" strokeWidth="1.6"/>
      <circle cx="336" cy="132" r="5" fill="#fff" opacity=".65"/>
      <ellipse cx="465" cy="347" rx="17" ry="14" fill="#171411" opacity=".3"/>
      <circle cx="460" cy="340" r="16" fill="#c98f00"/>
      <circle cx="460" cy="336" r="16" fill="#ffc21a" stroke="#171411" strokeWidth="1.6"/>
      <circle cx="456" cy="332" r="5" fill="#fff" opacity=".65"/>
      <ellipse cx="265" cy="427" rx="17" ry="14" fill="#171411" opacity=".3"/>
      <circle cx="260" cy="420" r="16" fill="#123f92"/>
      <circle cx="260" cy="416" r="16" fill="#1f5fd0" stroke="#171411" strokeWidth="1.6"/>
      <circle cx="256" cy="412" r="5" fill="#fff" opacity=".65"/>
      <ellipse cx="145" cy="307" rx="17" ry="14" fill="#171411" opacity=".3"/>
      <circle cx="140" cy="300" r="16" fill="#9c1717"/>
      <circle cx="140" cy="296" r="16" fill="#d92b2b" stroke="#171411" strokeWidth="1.6"/>
      <circle cx="136" cy="292" r="5" fill="#fff" opacity=".65"/>
      <g transform="translate(462 268) rotate(-12)">
      <rect x="4" y="7" width="58" height="58" rx="12" fill="#171411" opacity=".3"/>
      <rect width="58" height="58" rx="12" fill="#fff" stroke="#171411" strokeWidth="2"/>
      <circle cx="17" cy="15" r="5" fill="#171411"/>
      <circle cx="17" cy="29" r="5" fill="#171411"/>
      <circle cx="17" cy="43" r="5" fill="#171411"/>
      <circle cx="41" cy="15" r="5" fill="#171411"/>
      <circle cx="41" cy="29" r="5" fill="#171411"/>
      <circle cx="41" cy="43" r="5" fill="#171411"/>
      </g>
      <rect width="600" height="600" rx="10" fill="none" stroke="#171411" strokeWidth="5"/>
      </svg>
  );
};

export default Board;
