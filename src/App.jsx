import { useEffect, useMemo, useState } from 'react'

const LAUNCH = new Date('2027-01-10T12:00:00+01:00')
const PICK_COST = 50

const TASKS = [
  { id: 'waitlist', label: 'Join the launch waitlist', points: 100, hint: 'Automatic when you sign up on the Join page' },
  { id: 'ig', label: 'Follow @sephrytech on Instagram', points: 50, url: 'https://instagram.com/sephrytech', cta: 'Open Instagram' },
  { id: 'tiktok', label: 'Follow @sephrytech on TikTok', points: 50, url: 'https://www.tiktok.com/@sephrytech', cta: 'Open TikTok' },
  { id: 'whatsapp', label: 'Join the WhatsApp Channel', points: 50, url: 'https://whatsapp.com/channel/0029Vb7uHKPLo4hdqdtZL72f', cta: 'Open WhatsApp' },
  { id: 'x', label: 'Follow @sephrytech on X', points: 30, url: 'https://x.com/sephrytech', cta: 'Open X' },
  { id: 'share', label: 'Share the launch flyer with 2 friends', points: 70 },
  { id: 'daily', label: 'Daily check-in', points: 20, daily: true },
]

const PRIZES = [
  { label: '₦1,000 Airtime', kind: 'airtime', amount: 1000 },
  { label: '₦500 Airtime', kind: 'airtime', amount: 500 },
  { label: '₦500 Airtime', kind: 'airtime', amount: 500 },
  { label: '₦200 Airtime', kind: 'airtime', amount: 200 },
  { label: '₦200 Airtime', kind: 'airtime', amount: 200 },
  { label: '₦100 Airtime', kind: 'airtime', amount: 100 },
  { label: '₦100 Airtime', kind: 'airtime', amount: 100 },
  { label: '1 Month Zerøbyte Free', kind: 'zerobyte', amount: 0 },
  { label: 'Try Again', kind: 'none', amount: 0 },
  { label: 'Try Again', kind: 'none', amount: 0 },
  { label: 'Try Again', kind: 'none', amount: 0 },
  { label: 'Try Again', kind: 'none', amount: 0 },
]

const SOCIALS = [
  ['Instagram', 'https://instagram.com/sephrytech'],
  ['TikTok', 'https://www.tiktok.com/@sephrytech'],
  ['WhatsApp Channel', 'https://whatsapp.com/channel/0029Vb7uHKPLo4hdqdtZL72f'],
  ['X', 'https://x.com/sephrytech'],
  ['Sephry Tech', 'https://sephry-tech.vercel.app'],
]

const load = (k, d) => { try { const v = localStorage.getItem('adith-giveaway:' + k); return v ? JSON.parse(v) : d } catch { return d } }
const save = (k, v) => localStorage.setItem('adith-giveaway:' + k, JSON.stringify(v))
const shuffle = (a) => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1])
const go = (r) => { location.hash = r; window.scrollTo({ top: 0 }) }

function useCountdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const diff = Math.max(0, LAUNCH - now)
  return { days: Math.floor(diff / 864e5), hours: Math.floor(diff / 36e5) % 24, mins: Math.floor(diff / 6e4) % 60, secs: Math.floor(diff / 1e3) % 60 }
}

function Shell({ route, user, points, children }) {
  const links = [['/', 'Home'], ['/join', 'Join'], ['/tasks', 'Tasks'], ['/play', 'Play'], ['/winners', 'Winners']]
  return (
    <div className="page">
      <div className="aurora"><i /><i /><i /></div><div className="stars" />
      <header className="top">
        <a className="logo" href="#/"><svg width="40" height="40" viewBox="0 0 100 100" aria-label="ADITH logo"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7c3aed"/><stop offset=".55" stopColor="#2563eb"/><stop offset="1" stopColor="#06b6d4"/></linearGradient></defs><path d="M50 8 L92 92 L74 92 L50 40 L26 92 L8 92 Z" fill="url(#lg)"/><rect x="34" y="66" width="32" height="8" rx="4" fill="url(#lg)"/><circle cx="50" cy="26" r="5" fill="#06b6d4"/></svg><span className="word">ADITH</span></a>
        <nav className="nav">
          {links.map(([r, l]) => <a key={r} href={'#' + r} className={route === r ? 'on' : ''}>{l}</a>)}
        </nav>
        <span className="btn small" style={{ cursor: 'default' }}>{points} pts{user ? ` · ${user.name.split(' ')[0]}` : ''}</span>
      </header>
      {children}
      <footer>
        <div className="socials">{SOCIALS.map(([l, u]) => <a key={l} href={u} target="_blank" rel="noreferrer">{l}</a>)}</div>
        <p style={{ marginTop: 22 }}><b>ADITH</b> — Advancing Digital Innovation Through Human</p>
        <p>Sephry Tech · Sterling Technologies · Rizzbase — Built in Nigeria. For the world. · <a href="/admin">Team admin</a></p>
      </footer>
    </div>
  )
}

export default function App() {
  if (window.location.pathname === '/admin') return <AdminPage />
  const cd = useCountdown()
  const [route, setRoute] = useState(() => location.hash.replace('#', '') || '/')
  useEffect(() => { const f = () => setRoute(location.hash.replace('#', '') || '/'); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  const [user, setUser] = useState(() => load('user', null))
  const [points, setPoints] = useState(() => load('points', 0))
  const [done, setDone] = useState(() => load('done', {}))
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [deck, setDeck] = useState(() => shuffle(PRIZES))
  const [picked, setPicked] = useState(null)
  const [wins, setWins] = useState(() => load('wins', []))
  const [msg, setMsg] = useState('')
  const [pins, setPins] = useState(() => load('pins', []))

  useEffect(() => save('points', points), [points])
  useEffect(() => save('done', done), [done])
  useEffect(() => save('wins', wins), [wins])
  useEffect(() => save('pins', pins), [pins])

  const issuer = import.meta.env.VITE_ADITH_ID_ISSUER
  const clientId = import.meta.env.VITE_ADITH_ID_CLIENT_ID

  function signInWithAdith() {
    if (issuer && clientId) {
      const redirect = encodeURIComponent(window.location.origin + '/auth/callback')
      window.location.href = `${issuer}/authorize?client_id=${clientId}&response_type=code&scope=openid%20profile%20email&redirect_uri=${redirect}`
    } else {
      setMsg('Sign in with ADITH activates once the ADITH ID client is connected. Join the waitlist to play now — your points carry over.')
      go('/join')
    }
  }

  function joinWaitlist(e) {
    e.preventDefault()
    if (form.name.trim().length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) { setMsg('Enter your name and a valid email to join the waitlist.'); return }
    const u = { name: form.name.trim(), email: form.email.trim().toLowerCase(), phone: form.phone.trim(), joinedAt: new Date().toISOString() }
    setUser(u); save('user', u)
    if (!done.waitlist) { setDone(d => ({ ...d, waitlist: true })); setPoints(p => p + 100) }
    setMsg(`Welcome, ${u.name.split(' ')[0]}! You are on the launch waitlist with 100 points. Head to Tasks to earn more, then Play.`)
    const url = import.meta.env.VITE_SUPABASE_URL, key = import.meta.env.VITE_SUPABASE_ANON_KEY
    if (url && key) {
      fetch(`${url}/rest/v1/giveaway_waitlist`, {
        method: 'POST',
        headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates' },
        body: JSON.stringify({ name: u.name, email: u.email, phone: u.phone || null }),
      }).catch(() => {})
    }
  }

  function claimTask(t) {
    if (!user) { setMsg('Join the waitlist first — then tasks earn you points.'); go('/join'); return }
    const today = new Date().toISOString().slice(0, 10)
    const key = t.daily ? `${t.id}:${today}` : t.id
    if (done[key]) { setMsg('Already claimed. Come back tomorrow for the daily check-in.'); return }
    if (t.url) window.open(t.url, '_blank', 'noopener')
    setDone(d => ({ ...d, [key]: true })); setPoints(p => p + t.points)
    setMsg(`+${t.points} points — ${t.label}.`)
  }

  function pickCard(i) {
    if (!user) { setMsg('Join the waitlist first to play.'); go('/join'); return }
    if (picked !== null) return
    if (points < PICK_COST) { setMsg(`You need ${PICK_COST} points to pick a card. Complete tasks to earn more.`); go('/tasks'); return }
    setPoints(p => p - PICK_COST); setPicked(i)
    const prize = deck[i]
    if (prize.kind !== 'none') {
      let code = null
      if (prize.kind === 'airtime') {
        const idx = pins.findIndex(p => p.amount === prize.amount && !p.used)
        if (idx >= 0) { code = pins[idx].pin; setPins(ps => ps.map((p, j) => j === idx ? { ...p, used: true, winner: user.email } : p)) }
      }
      setWins(w => [{ label: prize.label, code, at: new Date().toISOString() }, ...w])
      setMsg(code ? `You won ${prize.label}! Your recharge PIN is on the Winners page — load it now, it is yours alone.`
        : `You won ${prize.label}! The team will send your prize to ${user.email}.`)
    } else setMsg('That card was empty. Earn more points and pick again — cards reshuffle every round.')
  }

  const msgBox = msg && <p className="msg" role="status">{msg}</p>

  let body
  if (route === '/join') body = (<>
    <div className="pagehead"><p className="kicker">Launch Waitlist</p><h1>Your seat for <span className="grad">10 January</span></h1>
      <p className="sub">Join the waitlist to reserve your place at the ADITH launch livestream — and unlock the giveaway.</p></div>
    {msgBox}
    <section className="card">
      {user ? (<div style={{ textAlign: 'center' }}>
        <h2>You are in, {user.name.split(' ')[0]} </h2>
        <p className="mut">{user.email} — seat reserved for Sunday 10 January 2027, live online with the founders and guest speakers.</p>
        <div className="cta"><a className="btn pri" href="#/tasks">Earn points</a><a className="btn" href="#/play">Pick a card</a></div>
      </div>) : (
        <form onSubmit={joinWaitlist} className="form">
          <input placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="Email address" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input placeholder="WhatsApp number (for prizes)" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <button className="btn pri" type="submit">Join waitlist · +100 points</button>
          <button className="btn" type="button" onClick={signInWithAdith}>Sign in with ADITH</button>
        </form>)}
    </section>
  </>)
  else if (route === '/tasks') body = (<>
    <div className="pagehead"><p className="kicker">Earn Points</p><h1>Complete tasks, <span className="grad">stack points</span></h1>
      <p className="sub">Every task brings you closer to the cards. Follow the profiles, join the channel, check in daily.</p></div>
    {msgBox}
    <section className="card"><div className="tasks">
      {TASKS.map(t => {
        const today = new Date().toISOString().slice(0, 10)
        const isDone = done[t.daily ? `${t.id}:${today}` : t.id]
        return (<div className="task" key={t.id}>
          <div><b>{t.label}</b>{t.url && <span className="small"><a href={t.url} target="_blank" rel="noreferrer">{t.cta} ↗</a></span>}{t.hint && <span className="mut small">{t.hint}</span>}</div>
          <button className="btn small" disabled={!!isDone} onClick={() => claimTask(t)}>{isDone ? 'Done ✓' : `+${t.points} pts`}</button>
        </div>)
      })}
    </div>
    <div className="cta"><a className="btn pri" href="#/play">Play the card game →</a></div></section>
  </>)
  else if (route === '/play') body = (<>
    <div className="pagehead"><p className="kicker">The Card Game</p><h1>Pick a card, <span className="grad">win airtime</span></h1>
      <p className="sub">Each pick costs {PICK_COST} points. Behind the cards: airtime up to ₦1,000 and free Zerøbyte months. Pick right and it is yours — pick empty and it is gone.</p></div>
    {msgBox}
    <section className="card">
      <div className="deck">
        {deck.map((p, i) => (
          <button key={i} className={`pcard ${picked === i ? (p.kind === 'none' ? 'lost' : 'won') : ''} ${picked !== null && picked !== i ? 'dim' : ''}`}
            onClick={() => pickCard(i)} disabled={picked !== null}>
            {picked === i ? <span>{p.label}</span> : <span className="back">A</span>}
          </button>))}
      </div>
      <div className="cta">
        {picked !== null && <button className="btn pri" onClick={() => { setDeck(shuffle(PRIZES)); setPicked(null); setMsg('New round — cards reshuffled. Pick wisely!') }}>Play again — reshuffle</button>}
        <a className="btn" href="#/tasks">Earn more points</a>
        <a className="btn" href="#/winners">My wins</a>
      </div>
    </section>
  </>)
  else if (route === '/winners') body = (<>
    <div className="pagehead"><p className="kicker">Winners & Rules</p><h1>Your <span className="grad">wins</span></h1></div>
    {msgBox}
    <section className="card">
      {wins.length === 0 ? <p className="mut" style={{ textAlign: 'center' }}>No wins yet — your prizes will appear here. <a href="#/play" style={{ color: '#67e8f9' }}>Pick a card →</a></p>
        : <div className="wins" style={{ borderTop: 'none', marginTop: 0 }}>{wins.map((w, i) => (
          <p key={i}><b>{w.label}</b>{w.code ? <> — PIN: <code>{w.code}</code></> : ' — team will send it to you'} <span className="mut small">{new Date(w.at).toLocaleString()}</span></p>))}</div>}
    </section>
    <section className="card rules"><h2>Rules</h2><ul>
      <li>One account per person. Duplicate or fake accounts lose their prizes.</li>
      <li>Airtime PINs are loaded by the ADITH team into the prize pool — when you win one, it is yours alone.</li>
      <li>ADITH will <b>never</b> ask you to pay anything to claim a prize. Anyone asking for payment is a scammer.</li>
      <li>Biggest prizes drop during the live launch on 10 January 2027 — be present to win them.</li>
    </ul></section>
  </>)
  else body = (<>
    <section className="hero">
      <p className="kicker">Official Launch Giveaway</p>
      <h1>We are officially <span className="grad">opening</span> —<br />and giving back.</h1>
      <p className="sub">ADITH declares itself open live online on <b>Sunday 10 January 2027</b>. Join the waitlist, complete tasks, earn points and pick a card to win airtime and more. Founders, guest speakers and you — live.</p>
      <div className="count">
        {[['Days', cd.days], ['Hours', cd.hours], ['Mins', cd.mins], ['Secs', cd.secs]].map(([l, v]) => (
          <div className="cbox" key={l}><b>{String(v).padStart(2, '0')}</b><span>{l}</span></div>))}
      </div>
      <div className="cta">
        <a className="btn pri" href="#/join">{user ? 'You are on the waitlist ✓' : 'Join the waitlist'}</a>
        <a className="btn" href="#/play">Pick a card</a>
        <button className="btn" onClick={signInWithAdith}>Sign in with ADITH</button>
      </div>
      {msgBox}
    </section>
    <div className="steps">
      <div className="step"><div className="n">01</div><h3>Join the waitlist</h3><p className="mut">Reserve your seat for the launch livestream and get 100 points free.</p></div>
      <div className="step"><div className="n">02</div><h3>Complete tasks</h3><p className="mut">Follow @sephrytech, join the WhatsApp Channel, share the flyer — points for every task.</p></div>
      <div className="step"><div className="n">03</div><h3>Pick a card</h3><p className="mut">Spend points to pick from 12 shuffled cards. Airtime up to ₦1,000 hides behind them.</p></div>
    </div>
  </>)

  return <Shell route={route} user={user} points={points}>{body}</Shell>
}

function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('adith-admin') === '1')
  const [pw, setPw] = useState('')
  const [pins, setPins] = useState(() => load('pins', []))
  const [pinText, setPinText] = useState('')
  const [msg, setMsg] = useState('')
  const wins = load('wins', [])
  const user = load('user', null)
  useEffect(() => save('pins', pins), [pins])

  function login(e) {
    e.preventDefault()
    if (pw === load('admin-pw', 'adith-admin')) { sessionStorage.setItem('adith-admin', '1'); setAuthed(true) }
    else setMsg('Wrong password.')
  }
  function parsePins(text) {
    const out = []
    for (const line of text.split('\n').map(s => s.trim()).filter(Boolean)) {
      const m = line.match(/(\d{2,5})\D+([0-9*]{10,})/) || line.match(/([0-9*]{10,})/)
      if (!m) continue
      out.push({ amount: m.length > 2 ? Number(m[1]) : 100, pin: m.length > 2 ? m[2] : m[1], used: false, addedAt: new Date().toISOString() })
    }
    return out
  }
  function addFromText() {
    const parsed = parsePins(pinText)
    if (!parsed.length) { setMsg('No valid PINs found. One per line: amount PIN'); return }
    setPins(p => [...p, ...parsed]); setPinText(''); setMsg(parsed.length + ' card(s) uploaded to the pool.')
  }
  function addFromFile(e) {
    const f = e.target.files?.[0]; if (!f) return
    f.text().then(t => {
      const parsed = parsePins(t)
      if (!parsed.length) { setMsg('No valid PINs found in that file.'); return }
      setPins(p => [...p, ...parsed]); setMsg(parsed.length + ' card(s) uploaded from ' + f.name + '.')
    })
  }
  const left = pins.filter(p => !p.used)
  const byAmount = {}
  left.forEach(p => { byAmount[p.amount] = (byAmount[p.amount] || 0) + 1 })

  if (!authed) return (
    <div className="page"><div className="aurora"><i /><i /><i /></div><div className="stars" />
      <header className="top"><a className="logo" href="/"><svg width="40" height="40" viewBox="0 0 100 100" aria-label="ADITH logo"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7c3aed"/><stop offset=".55" stopColor="#2563eb"/><stop offset="1" stopColor="#06b6d4"/></linearGradient></defs><path d="M50 8 L92 92 L74 92 L50 40 L26 92 L8 92 Z" fill="url(#lg)"/><rect x="34" y="66" width="32" height="8" rx="4" fill="url(#lg)"/><circle cx="50" cy="26" r="5" fill="#06b6d4"/></svg><span className="word">ADITH</span></a></header>
      <section className="card" style={{ maxWidth: 460, margin: '60px auto' }}>
        <h2>Team admin</h2>
        <p className="mut">Enter the admin password to manage airtime cards and prizes. Default is <code>adith-admin</code> — change it after first login.</p>
        <form onSubmit={login} className="form" style={{ marginTop: 16 }}>
          <input type="password" placeholder="Admin password" value={pw} onChange={e => setPw(e.target.value)} />
          <button className="btn pri" type="submit">Open admin page</button>
        </form>
        {msg && <p className="msg">{msg}</p>}
      </section>
    </div>
  )

  return (
    <div className="page"><div className="aurora"><i /><i /><i /></div><div className="stars" />
      <header className="top">
        <a className="logo" href="/"><svg width="40" height="40" viewBox="0 0 100 100" aria-label="ADITH logo"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7c3aed"/><stop offset=".55" stopColor="#2563eb"/><stop offset="1" stopColor="#06b6d4"/></linearGradient></defs><path d="M50 8 L92 92 L74 92 L50 40 L26 92 L8 92 Z" fill="url(#lg)"/><rect x="34" y="66" width="32" height="8" rx="4" fill="url(#lg)"/><circle cx="50" cy="26" r="5" fill="#06b6d4"/></svg><span className="word">ADITH ADMIN</span></a>
        <a className="btn small" href="/">← Giveaway site</a>
      </header>
      {msg && <p className="msg" role="status">{msg}</p>}
      <section className="card">
        <h2>Airtime card pool</h2>
        <p className="mut">Cards available: <b>{left.length}</b>{Object.keys(byAmount).length > 0 && ' (' + Object.entries(byAmount).map(([a, n]) => '₦' + a + ' × ' + n).join(', ') + ')'}. Used: {pins.length - left.length}.</p>
        <div className="form" style={{ marginTop: 16, maxWidth: 'none' }}>
          <textarea rows={6} value={pinText} onChange={e => setPinText(e.target.value)} placeholder={'Paste cards, one per line:\n500 1234-5678-9012-3456\n1000 9876-5432-1098-7654'} />
          <button className="btn pri" onClick={addFromText}>Upload pasted cards</button>
          <label className="btn" style={{ textAlign: 'center', cursor: 'pointer' }}>
            Upload from file (.txt / .csv)
            <input type="file" accept=".txt,.csv" onChange={addFromFile} style={{ display: 'none' }} />
          </label>
        </div>
      </section>
      <section className="card">
        <h2>Cards in pool</h2>
        {pins.length === 0 ? <p className="mut">No cards yet. Upload airtime cards above.</p> : (
          <div className="tasks">{pins.map((p, i) => (
            <div className="task" key={i}>
              <div><b>₦{p.amount}</b> · <code>{p.used ? '•••• used' : p.pin}</code>
                <span className="mut small">{p.used ? 'Won by ' + (p.winner || 'unknown') : 'Available'}</span></div>
              {!p.used && <button className="btn small" onClick={() => setPins(ps => ps.filter((_, j) => j !== i))}>Remove</button>}
            </div>))}</div>)}
      </section>
      <section className="card">
        <h2>Waitlist & wins (this browser demo)</h2>
        <p className="mut">{user ? 'Latest waitlist join: ' + user.name + ' (' + user.email + ')' : 'No waitlist joins in this browser yet. Full list lives in Supabase once connected.'}</p>
        {wins.length > 0 && <div className="wins">{wins.map((w, i) => <p key={i}><b>{w.label}</b> <span className="mut small">{new Date(w.at).toLocaleString()}</span></p>)}</div>}
        <div className="form" style={{ marginTop: 18, maxWidth: 'none' }}>
          <input type="password" placeholder="New admin password" id="newpw" />
          <button className="btn" onClick={() => { const v = document.getElementById('newpw').value; if (v.length >= 6) { save('admin-pw', v); setMsg('Admin password changed.') } else setMsg('Password must be at least 6 characters.') }}>Change admin password</button>
        </div>
      </section>
      <footer><p>ADITH Giveaway admin — airtime pool, prizes and winners.</p></footer>
    </div>
  )
}
