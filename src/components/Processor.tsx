import type { ProjectId } from '../i18n/translations'

// The same physical traces carry the idle traffic and light up on project selection.
const traces = [
  'M -8 61 L 69 105 L 105 84 L 234 158',
  'M -8 85 L 112 154 L 139 138 L 218 184',
  'M -8 177 L 76 225 L 166 173 L 229 210',
  'M 17 303 L 91 260 L 130 282 L 238 220',
  'M 45 358 L 218 258 L 218 237',
  'M 162 367 L 162 327 L 251 276 L 251 244',
  'M 204 0 L 204 48 L 250 75 L 250 146',
  'M 347 0 L 347 37 L 288 71 L 288 132',
  'M 540 37 L 400 118 L 376 104 L 287 156',
  'M 547 99 L 468 144 L 444 130 L 330 196',
  'M 547 174 L 487 209 L 433 178 L 352 225',
  'M 544 311 L 366 208',
  'M 487 350 L 487 310 L 349 230',
  'M 416 362 L 337 316 L 337 283 L 275 247',
  'M 350 370 L 296 339 L 296 296 L 270 281',
]

const marks = {
  home: ['110000011','111000111','111101111','110111011','110010011','110000011','110000011'],
  lectilo: ['111000111','100111001','100010001','100010001','100010001','111010111','000111000'],
  vivolab: ['000100000','000100000','000100100','111010111','000010000','000010000','000010000'],
  kichat: ['011111110','100000001','101010101','100000001','011101110','001100000','001000000'],
}

function Plate({ y, top = false, warm = false }: { y: number; top?: boolean; warm?: boolean }) {
  const edge = warm ? '#f89b51' : '#6697c6'
  return (
    <g transform={'translate(270 ' + y + ')'}>
      <path d="M-125 0v10q0 4 6 7L-9 80q9 5 18 0l110-63q6-3 6-7V0" fill="url(#rim)" stroke={edge} strokeOpacity=".65" />
      <g transform="matrix(.866 .5 -.866 .5 0 -75)">
        <rect width="150" height="150" rx="10" fill={warm ? 'url(#amber)' : 'url(#glass)'} stroke={edge} strokeWidth="1.25" />
        <rect x="6" y="6" width="138" height="138" rx="7" fill="url(#pins)" stroke={edge} strokeOpacity=".4" />
        {!top && <rect x="24" y="24" width="102" height="102" rx="4" fill="none" stroke={edge} strokeDasharray="3 3" />}
        {[12, 138].map(x => [12, 138].map(y => <circle key={[x,y].join()} cx={x} cy={y} r="2.1" fill={warm ? '#ffc089' : '#95b9de'} />))}
      </g>
      <path d="M-124 3l115 66q9 5 18 0L124 3" fill="none" stroke={warm ? '#ffc188' : '#a1c6ea'} strokeOpacity=".85"/>
      {Array.from({ length: 15 }, (_, i) =>
        <path key={i} d="M0 0v5" stroke={warm ? '#ffba78' : '#6487b1'} transform={'translate(' + (31+i*5) + ' ' + (61-i*2.88) + ')'} />)}
      {[0, 1, 2].map(i => <circle key={i} cx={-98+i*7} cy={24+i*4} r="1.7" fill={i === 2 ? '#698aab' : '#ffac66'} />)}
    </g>
  )
}

export default function Processor({ active }: { active: ProjectId | null }) {
  return (
    <svg className="processor" viewBox="0 0 540 360" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="rim">
          <stop stopColor="#1d334c"/><stop offset=".48" stopColor="#12273f"/><stop offset=".53" stopColor="#0a1524"/><stop offset="1" stopColor="#1d3450"/>
        </linearGradient>
        <linearGradient id="glass" x2=".95" y2="1">
          <stop stopColor="#1b3554"/><stop offset=".48" stopColor="#11263d" stopOpacity=".95"/><stop offset="1" stopColor="#213d5a"/>
        </linearGradient>
        <linearGradient id="amber" x2="1" y2="1">
          <stop stopColor="#6d432b"/><stop offset=".55" stopColor="#281e1c"/><stop offset="1" stopColor="#b35923"/>
        </linearGradient>
        <pattern id="pins" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r=".78" fill="#9dc4ea" opacity=".46"/>
        </pattern>
        <g id="pixel"><path d="M0 0H9V9H0Z" fill="#e27332"/><path d="M-2-2H7V7H-2Z" fill="#ffb366" stroke="#ffcd95" strokeWidth=".65"/></g>
      </defs>
      <g stroke="#537da6" strokeWidth=".9">
        {traces.map((d,i) => <g key={d}>
          <path d={d} opacity=".62"/>
          <path d={d} transform="translate(0 6)" opacity=".28"/>
          {i % 3 !== 2 && <path className="signal" d={d} pathLength="100" style={{ animationDelay: -i * 1.23 + 's' }}/>}
        </g>)}
        {[[69,105],[112,154],[91,260],[218,258],[400,118],[468,144],[433,178],[337,316],[204,48],[487,310]].map(([x,y],i) =>
          <g key={i}><circle cx={x} cy={y} r="4" fill="#0a1626"/><circle cx={x} cy={y} r="1.6" stroke="none" fill={i%3 === 0 ? '#ffac6a' : '#8badcc'}/></g>)}
      </g>
      <Plate y={228} />
      <Plate y={179} warm />
      <path d="M151 133v96m238-96v96m-119-29v102" stroke="#afbfcd" opacity=".55" strokeDasharray="3 4"/>
      <Plate y={130} top />
      <g transform="matrix(.866 .5 -.866 .5 261 84)" className="glyph" key={active ?? 'home'}>
        {marks[active ?? 'home'].map((line,y) => [...line].map((bit,x) => bit === '1' &&
          <use key={x} href="#pixel" x={x*12} y={y*12} />))}
      </g>
    </svg>
  )
}
