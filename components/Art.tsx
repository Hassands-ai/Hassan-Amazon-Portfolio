/** Flat product illustrations drawn for this site. */
export default function Art({ name }: { name: string }) {
  return (
    <svg className="art" viewBox="0 0 240 240" fill="none" aria-hidden="true">
      <ellipse cx="120" cy="216" rx="82" ry="12" fill="#000" opacity=".2" />
      {shapes[name] ?? shapes.box}
    </svg>
  );
}

const shapes: Record<string, React.ReactNode> = {
  burner: (
    <>
      <g className="smoke" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".85">
        <path d="M104 70c-14-16 14-24 0-42" /><path d="M134 66c-14-18 14-28 0-48" />
      </g>
      <path d="M72 96h96l-14 40H86z" fill="#ffd36b" /><path d="M72 96h96l-4 12H76z" fill="#fff0c2" />
      <rect x="106" y="134" width="28" height="38" fill="#e8a83a" />
      <path d="M78 214c0-28 18-44 42-44s42 16 42 44z" fill="#ffc34d" /><path d="M120 170c24 0 42 16 42 44h-26c0-20-4-34-16-44z" fill="#e29a2a" />
      <circle cx="100" cy="196" r="7" fill="#24164f" />
    </>
  ),
  board: (
    <>
      <rect x="58" y="40" width="124" height="172" rx="20" fill="#cdd5e4" /><rect x="58" y="40" width="112" height="172" rx="20" fill="#eef2fa" />
      <rect x="96" y="54" width="36" height="13" rx="6.500" fill="#8a96b3" />
      <path d="M84 188 150 92" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
      <circle cx="104" cy="158" r="25" fill="#ff6a4d" /><path d="M104 133c4-14 14-16 22-15-2 9-10 15-22 15z" fill="#2fbf71" /><circle cx="95" cy="150" r="6" fill="#ffb3a3" />
      <path d="M138 176c16-6 26-22 24-40-16 4-28 20-24 40z" fill="#2fbf71" />
    </>
  ),
  fabric: (
    <>
      <path d="M44 86c30-18 122-18 152 0v110c-30 18-122 18-152 0z" fill="#ff5f9b" />
      <path d="M150 74c20 3 36 7 46 12v110c-10 6-26 10-46 12z" fill="#d93a7b" />
      <ellipse cx="120" cy="86" rx="76" ry="22" fill="#ff93bd" /><ellipse cx="120" cy="86" rx="44" ry="12" fill="#d93a7b" /><ellipse cx="120" cy="86" rx="20" ry="6" fill="#fff" />
      <path d="M44 120c30 18 122 18 152 0M44 154c30 18 122 18 152 0" stroke="#ffc4da" strokeWidth="5" />
      <path d="M160 200c26-4 44 6 60 14" stroke="#ff93bd" strokeWidth="14" strokeLinecap="round" />
    </>
  ),
  bottle: (
    <>
      <rect x="98" y="30" width="44" height="34" rx="7" fill="#24164f" /><rect x="106" y="62" width="28" height="14" fill="#8f7be0" />
      <rect x="76" y="74" width="88" height="140" rx="22" fill="#fff" /><path d="M136 74h6a22 22 0 0 1 22 22v96a22 22 0 0 1-22 22h-6z" fill="#dcd5fb" />
      <rect x="76" y="116" width="88" height="54" fill="#ffb648" /><path d="M94 134h42M94 150h26" stroke="#24164f" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  mug: (
    <>
      <path d="M160 98h16a28 28 0 0 1 0 72h-16" stroke="#fff" strokeWidth="14" />
      <path d="M66 74h98v106a34 34 0 0 1-34 34h-30a34 34 0 0 1-34-34z" fill="#25d0b0" /><path d="M140 74h24v106a34 34 0 0 1-24 32z" fill="#12a68b" />
      <rect x="58" y="58" width="114" height="22" rx="11" fill="#fff" /><rect x="100" y="42" width="30" height="18" rx="6" fill="#dcefff" />
      <circle cx="104" cy="142" r="18" fill="#fff" opacity=".9" /><path d="m96 142 6 7 11-14" stroke="#12a68b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  backpack: (
    <>
      <path d="M96 58c0-28 48-28 48 0" stroke="#fff" strokeWidth="10" />
      <path d="M60 112c0-34 24-60 60-60s60 26 60 60v80a22 22 0 0 1-22 22H82a22 22 0 0 1-22-22z" fill="#3ea1ff" /><path d="M146 58c20 9 34 29 34 54v80a22 22 0 0 1-22 22h-12z" fill="#1f7bdb" />
      <rect x="78" y="136" width="84" height="60" rx="14" fill="#ffd36b" /><path d="M78 154h84" stroke="#e29a2a" strokeWidth="6" /><rect x="113" y="150" width="14" height="20" rx="5" fill="#24164f" />
      <path d="M86 104h68" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  lamp: (
    <>
      <path d="M126 96 210 186 88 196z" fill="#fff3b8" opacity=".55" />
      <rect x="54" y="198" width="86" height="16" rx="8" fill="#fff" /><path d="M96 200 74 124l52-48" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="74" cy="124" r="10" fill="#ffb648" /><path d="M104 60l34-26 40 50-54 22z" fill="#ff6a4d" /><path d="M138 34l40 50-20 8-36-46z" fill="#d9432a" /><circle cx="146" cy="100" r="13" fill="#ffe27a" />
    </>
  ),
  phone: (
    <>
      <rect x="72" y="28" width="98" height="186" rx="24" fill="#24164f" /><rect x="80" y="36" width="82" height="170" rx="17" fill="#7ee0ff" />
      <path d="M80 130c28-30 54 22 82-14v73a17 17 0 0 1-17 17H97a17 17 0 0 1-17-17z" fill="#ff5f9b" /><path d="M80 164c28-24 54 14 82-10v35a17 17 0 0 1-17 17H97a17 17 0 0 1-17-17z" fill="#ffb648" />
      <rect x="104" y="44" width="34" height="9" rx="4.500" fill="#24164f" /><circle cx="140" cy="84" r="12" fill="#fff" />
    </>
  ),
  jar: (
    <>
      <rect x="40" y="110" width="74" height="104" rx="15" fill="#e6fbff" /><path d="M40 156h74v43a15 15 0 0 1-15 15H55a15 15 0 0 1-15-15z" fill="#ffb648" /><rect x="36" y="94" width="82" height="22" rx="9" fill="#c98a52" />
      <rect x="110" y="62" width="90" height="152" rx="17" fill="#fff" /><path d="M110 122h90v75a17 17 0 0 1-17 17h-56a17 17 0 0 1-17-17z" fill="#ff7b5c" /><rect x="105" y="44" width="100" height="24" rx="10" fill="#a96b38" />
      <rect x="130" y="146" width="50" height="34" rx="6" fill="#fff" /><path d="M140 163h30" stroke="#24164f" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  book: (
    <>
      <path d="M58 40h112a14 14 0 0 1 14 14v160H72a14 14 0 0 1-14-14z" fill="#1f7bdb" /><path d="M72 196h112v18H72a9 9 0 0 1 0-18z" fill="#fff" /><path d="M58 40h16v156H72a14 14 0 0 0-14 9z" fill="#155aa6" />
      <g fill="#fff"><rect x="92" y="62" width="19" height="19" rx="4" /><rect x="116" y="62" width="19" height="19" rx="4" /><rect x="140" y="62" width="19" height="19" rx="4" /><rect x="92" y="86" width="19" height="19" rx="4" /><rect x="140" y="86" width="19" height="19" rx="4" /></g><rect x="116" y="86" width="19" height="19" rx="4" fill="#ffd36b" />
      <path d="M92 150c10-22 38-26 54-6 6-9 14-12 20-11-4 8-4 18 0 26-8 1-15-3-20-10-16 20-44 20-54 1z" fill="#7ee0ff" /><circle cx="108" cy="146" r="4" fill="#24164f" />
    </>
  ),
  box: (
    <>
      <path d="m120 60 84 34v82l-84 38-84-38V94z" fill="#d99a57" /><path d="m120 60 84 34-84 36-84-36z" fill="#f6c78c" /><path d="M120 130v84l84-38V94z" fill="#b97a3b" />
      <path d="m76 77 84 35v26l22-9v-26L98 68z" fill="#fff" opacity=".85" /><path d="m54 142 34 15M54 158l22 10" stroke="#7d4d1f" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  chart: (
    <>
      <rect x="30" y="44" width="180" height="168" rx="22" fill="#fff" />
      <g className="grow"><rect x="52" y="150" width="24" height="40" rx="6" fill="#b9a6ff" /><rect x="86" y="126" width="24" height="64" rx="6" fill="#8e6dff" /><rect x="120" y="104" width="24" height="86" rx="6" fill="#6332ff" /><rect x="154" y="80" width="24" height="110" rx="6" fill="#ff4f7b" /></g>
      <path d="m56 124 38-26 34-12 46-32" stroke="#24164f" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="m154 50 22 2-6 21" stroke="#24164f" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  donut: (
    <>
      <circle cx="120" cy="122" r="64" stroke="#fff" strokeOpacity=".35" strokeWidth="40" />
      <circle className="sweep" cx="120" cy="122" r="64" stroke="#ffd36b" strokeWidth="40" pathLength="100" strokeDasharray="79.2 100" transform="rotate(-90 120 122)" />
      <circle cx="120" cy="122" r="36" fill="#fff" /><path d="m106 122 10 11 19-23" stroke="#24164f" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};
