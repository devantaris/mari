import React from 'react';

export const MAIN_ACTION = 'Run a transaction';
export const GITHUB = 'https://github.com/devantaris/mari';
export const LINKEDIN = 'https://www.linkedin.com/in/devansh-kumar-3b3701217/';

const Logo: React.FC = () => (
  <a className="nav__logo" href="#top">
    <span className="mark mark--initial" aria-hidden="true">M</span>MARI
  </a>
);

const Chev: React.FC = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Nav: React.FC = () => (
  <header className="nav">
    <div className="wrap nav__bar">
      <a className="skip-link" href="#top">Skip to content</a>
      <Logo />
      <nav className="nav__links" aria-label="Main">
        <div className="nav__item">
          <a className="nav__link" href="#workstation">Engine <Chev /></a>
          <div className="nav__menu">
            <div className="wrap grid">
              <div className="menu-col span-3">
                <p className="t-label">Try it</p>
                <a href="#workstation">Workstation<span>Score a payment live</span></a>
                <a href="#states">Decision routes<span>Four actions, one rule each</span></a>
              </div>
              <div className="menu-col span-3">
                <p className="t-label">Inside</p>
                <a href="#layers">Layers<span>SVM, Dempster-Shafer, SHAP</span></a>
                <a href="#versions">Versions<span>V1 to V4 on one test set</span></a>
              </div>
              <a className="menu-card span-3 start-10" href="#versions">
                <div className="panel">
                  <div className="stage stage--fade-br">
                    <div className="at-corner" style={{ '--ax': '24px', '--ay': '24px' } as React.CSSProperties}>
                      <div className="ui ui-panel dr dr--mini">
                        <div className="dr__head"><span className="dr__crumb">TX-208815</span><span className="chip" data-route="pend">Pend</span></div>
                        <div className="dr__shap">
                          <span>V10</span><i style={{ '--v': 0.33 } as React.CSSProperties} data-sign="pos" /><b>+0.33</b>
                          <span>V4</span><i style={{ '--v': 0.18 } as React.CSSProperties} data-sign="neg" /><b>−0.18</b>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="t-card">New in V4</span>
                <span className="t-small muted">Reason codes on every pend</span>
              </a>
            </div>
          </div>
        </div>
        <div className="nav__item"><a className="nav__link" href="#versions">Versions</a></div>
        <div className="nav__item"><a className="nav__link" href="#method">Method</a></div>
        <div className="nav__item"><a className="nav__link" href="#results">Results</a></div>
        <div className="nav__item"><a className="nav__link" href="#author">Author</a></div>
      </nav>
      <div className="nav__actions">
        <a className="nav__link" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className="btn btn--primary" href="#workstation">{MAIN_ACTION}</a>
      </div>
      <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </button>
    </div>
  </header>
);

export const Closing: React.FC = () => (
  <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
    <div className="wrap">
      <div className="closing__cta close--word">
        <div className="section-head--split">
          <div>
            <h2 id="close-h">Score a payment with MARI</h2>
            <p className="t-lead">Six scenarios or a random draw, routed by the same four versions.</p>
          </div>
          <a className="btn btn--primary" href="#workstation">{MAIN_ACTION}</a>
        </div>
        <p className="close__word mari-word" aria-hidden="true"><span>M</span><span>A</span><span>R</span><span>I</span></p>
      </div>
      <div className="closing__links">
        <div className="grid">
          <div className="span-4 stack-4">
            <a className="nav__logo" href="#top">MARI</a>
            <p className="footer__lede">Multi-Axis Risk Intelligence, a fraud engine by Devansh Kumar.</p>
          </div>
          <div className="span-2 footer__col"><h3>Engine</h3><ul><li><a href="#workstation">Workstation</a></li><li><a href="#states">Routes</a></li><li><a href="#layers">Layers</a></li></ul></div>
          <div className="span-2 footer__col"><h3>Versions</h3><ul><li><a href="#versions">V1 to V4</a></li><li><a href="#statement">Why doubt</a></li></ul></div>
          <div className="span-2 footer__col"><h3>Method</h3><ul><li><a href="#method">Formulas</a></li><li><a href="#thresholds">Thresholds</a></li><li><a href="#results">Results</a></li></ul></div>
          <div className="span-2 footer__col"><h3>Author</h3><ul><li><a href="#author">Citation</a></li><li><a href="#faq">Questions</a></li><li><a href={GITHUB} target="_blank" rel="noopener noreferrer">Source code</a></li><li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li></ul></div>
        </div>
        <div className="footer__legal">
          <span>&copy; 2026 Devansh Kumar, Bennett University</span>
          <div className="socials" />
        </div>
      </div>
    </div>
  </footer>
);
