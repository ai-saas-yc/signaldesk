import { useEffect, useMemo, useState } from 'react'

type Health = { status: string; service: string; environment?: string }

const signals = [
  { source: 'Slack', title: 'Enterprise exports', detail: '14 customers asked for scheduled CSV and S3 delivery this week.', delta: '+31%', color: 'violet' },
  { source: 'Intercom', title: 'Approval workflows', detail: 'A fast-growing cluster across fintech and health teams.', delta: '+18%', color: 'orange' },
  { source: 'Gong', title: 'SOC 2 evidence', detail: 'Mentioned in 8 late-stage calls with $420k in open pipeline.', delta: '$420k', color: 'green' },
]

const logos = ['Arcade', 'Basecase', 'Northstar', 'Loomly', 'Tandem']

function App() {
  const [health, setHealth] = useState<Health | null>(null)
  const [menu, setMenu] = useState(false)
  const api = useMemo(() => (import.meta.env.VITE_API_URL || '').replace(/\/$/, ''), [])

  useEffect(() => {
    if (!api) return

    const controller = new AbortController()
    fetch(`${api}/health`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Health check failed: ${response.status}`)
        return response.json() as Promise<Health>
      })
      .then(setHealth)
      .catch((error: unknown) => {
        if ((error as DOMException).name !== 'AbortError') setHealth(null)
      })

    return () => controller.abort()
  }, [api])

  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#top" aria-label="SignalDesk home"><span className="mark"><i /><i /><i /></span>signaldesk</a>
        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu" aria-expanded={menu} aria-controls="primary-navigation">{menu ? 'Close' : 'Menu'}</button>
        <div className={menu ? 'navlinks open' : 'navlinks'} id="primary-navigation">
          <a href="#product">Product</a><a href="#how">How it works</a><a href="#founder">Company</a>
          <a className="login" href="#demo">Sign in</a><a className="navcta" href="#demo">Book a demo <span>↗</span></a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="eyebrow"><span className="yc">Y</span> Backed by Y Combinator <b>S26</b></div>
        <h1>Know what your<br />customers need <em>next.</em></h1>
        <p className="lead">SignalDesk turns every conversation into clear, ranked product signal so your team can build with conviction.</p>
        <div className="actions"><a className="primary" href="#demo">See your signal <span>↗</span></a><a className="secondary" href="#product"><span className="play">▶</span> Watch 90 sec</a></div>
        <div className="proof"><div className="faces"><span>A</span><span>M</span><span>J</span><span>R</span></div><p><b>4.9/5</b><br />from product teams</p></div>
      </section>

      <section className="product-wrap" id="product">
        <div className="glow" />
        <div className="dashboard shell">
          <aside>
            <a className="dashbrand"><span className="mark small"><i /><i /><i /></span>signaldesk</a>
            <small>WORKSPACE</small>
            <div className="workspace"><span>AC</span><div><b>Acme Cloud</b><p>Growth</p></div><i>⌄</i></div>
            <div className="side-nav"><button className="active">⌁ Signal inbox <b>24</b></button><button>⌕ Ask SignalDesk</button><button>▱ Briefs</button><button>◇ Sources</button></div>
            <small>COLLECTIONS</small>
            <div className="side-nav"><button><i className="dot purple" />Enterprise</button><button><i className="dot orange" />Activation</button><button><i className="dot green" />Retention</button></div>
            <div className="ally-card"><div className="avatar">A</div><div><b>Ally Chen</b><p>Founder workspace</p></div><span>•••</span></div>
          </aside>
          <div className="dashmain">
            <header><div><p>Signal inbox</p><h2>Good morning, Ally.</h2></div><div className="status"><i className={health ? 'online' : ''} />{health ? 'API live' : 'Demo mode'}</div></header>
            <div className="dashfilters"><button className="selected">All signals <b>24</b></button><button>Trending</button><button>Revenue risk</button><button className="filter">⌘ Filter</button></div>
            <div className="summary"><div><small>THIS WEEK</small><b>187</b><span>conversations analyzed</span></div><div><small>TOP OPPORTUNITY</small><b>$420k</b><span>pipeline tied to requests</span></div><div><small>TIME SAVED</small><b>26h</b><span>of manual synthesis</span></div></div>
            <div className="signal-title"><h3>Signals gaining momentum</h3><span>Updated just now</span></div>
            <div className="signal-list">{signals.map((s, i) => <article key={s.title}><div className={'source ' + s.color}>{s.source.slice(0, 1)}</div><div className="signal-copy"><div><b>{s.title}</b><span className={'trend ' + s.color}>{s.delta}</span></div><p>{s.detail}</p><small>{s.source} · {3 + i * 4} sources · Today</small></div><button type="button" aria-label={`View ${s.title} signal`}>→</button></article>)}</div>
          </div>
        </div>
      </section>

      <section className="logos shell"><p>Built for teams who listen closely</p><div>{logos.map((x) => <span key={x}>{x}</span>)}</div></section>

      <section className="feature shell" id="how">
        <div className="section-kicker">THE SIGNAL LOOP</div><h2>From customer noise<br />to your <em>next move.</em></h2><p className="section-lead">One place to hear, understand, and act on what matters.</p>
        <div className="steps">
          <article><span>01</span><div className="step-visual sources"><i>S</i><i>I</i><i>G</i><i>Z</i><b>+</b></div><h3>Connect every channel</h3><p>Slack, Intercom, Gong, email, calls, and more. SignalDesk listens where customers already talk.</p></article>
          <article><span>02</span><div className="step-visual clusters"><div /><div /><div /><div /><i>AI</i></div><h3>Let AI find the pattern</h3><p>Duplicate requests become ranked themes with evidence, revenue context, and momentum.</p></article>
          <article><span>03</span><div className="step-visual brief"><div><small>WEEKLY BRIEF</small><b>Top 3 product signals</b><span /><span /><span /></div></div><h3>Ship the right thing</h3><p>Share a decision-ready brief with product, sales, and leadership in one click.</p></article>
        </div>
      </section>

      <section className="quote"><div className="shell"><blockquote>“We stopped debating the loudest anecdote and started building against evidence. SignalDesk changed our roadmap in the first week.”</blockquote><div className="quote-person"><div>MK</div><p><b>Maya Kim</b><br />VP Product, Northstar</p><span>northstar</span></div></div></section>

      <section className="founder shell" id="founder">
        <div className="portrait"><div className="portrait-bg" /><div className="portrait-avatar">A</div><span>YC S26</span></div>
        <div><div className="section-kicker">BUILT BY PRODUCT PEOPLE</div><h2>Meet Ally.</h2><p>Ally Chen is the cofounder and CEO of SignalDesk. Before starting the company, she led product at two fast-growing SaaS teams and spent too many Fridays manually tagging customer feedback.</p><p>SignalDesk is the tool she wished every team had: fast, opinionated, and grounded in what customers actually say.</p><div className="founder-links"><a href="https://github.com/qa-runner2-star">GitHub ↗</a><a href="mailto:qa-runner2@ara.so">Email ↗</a></div><aside className="team-credit" aria-label="SignalDesk cofounder"><div className="credit-avatar" aria-hidden="true">S</div><div><small>COFOUNDER</small><b>Sal</b><p>Product and engineering, turning customer signal into what ships next.</p></div><a href="https://github.com/qa-runner3-web" aria-label="Sal on GitHub">GitHub ↗</a></aside></div>
      </section>

      <section className="cta" id="demo"><div className="shell"><div className="yc-badge">Y</div><h2>Your roadmap is already<br />in your conversations.</h2><p>See the signal in under 30 minutes.</p><a className="demo-link" href="mailto:qa-runner2@ara.so?subject=SignalDesk%20founder%20demo">Book a founder demo <span aria-hidden="true">↗</span></a><small>Opens your email to reach the founding team directly.</small></div></section>

      <footer className="shell"><a className="brand"><span className="mark"><i /><i /><i /></span>signaldesk</a><p>Customer intelligence that ships.</p><div><a href="#product">Product</a><a href="#founder">Company</a><a href="https://github.com/ai-saas-yc">GitHub</a></div><small>© 2026 SignalDesk, Inc. San Francisco, CA</small></footer>
    </main>
  )
}

export default App
