import React, { useState } from 'react';
import { GITHUB, LINKEDIN } from './Chrome';

const css = (o: Record<string, string | number>) => o as React.CSSProperties;
// a phone holds the diagram on its busiest still, as the kit does for every loop there
const PHONE = typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches;

/* ---------------------------------------------------------------- routes (split-text-left) */
export const States: React.FC = () => (
  <section className="section" id="states" aria-labelledby="states-h">
    <div className="wrap">
      <div className="grid grid--top fill">
        <div className="span-5 stack-6">
          <h2 id="states-h">Four decision routes for every card payment</h2>
          <p className="t-lead">Where a payment lands sets what happens next. Each answer also carries its expected loss.</p>
          <ul className="rows">
            <li><span className="rows__name"><span className="chip-dot" data-route="approve" aria-hidden="true" />Approve</span><p>Risk under 0.30 and the models agree.</p><span className="rows__value">Goes through</span></li>
            <li><span className="rows__name"><span className="chip-dot" data-route="stepup" aria-hidden="true" />Step-up</span><p>Risk from 0.30 to 0.80.</p><span className="rows__value">OTP or biometric</span></li>
            <li><span className="rows__name"><span className="chip-dot" data-route="pend" aria-hidden="true" />Pend</span><p>The models disagree or the pattern is new.</p><span className="rows__value">Held, with reasons</span></li>
            <li><span className="rows__name"><span className="chip-dot" data-route="decline" aria-hidden="true" />Decline</span><p>Risk 0.80 or more and all five agree.</p><span className="rows__value">Blocked</span></li>
          </ul>
        </div>
        <div className="frame frame--split frame--lit frame--fill span-6 start-7">
          <div className="stage stage--fade-b">
            <div className="at-corner fit to-edge" style={css({ '--fit-max': '460px', '--ax': '48px', '--ay': '48px' })}>
              <div className="ui ui-panel ui-code" role="img" aria-label="The API response for a step-up: risk 0.52, spread 0.008, expected loss 520 dollars, a 10 dollar challenge cost">
                <div className="ui-code__tabs">
                  <span className="ui-code__tab is-on"><i className="ui-code__lang">{'{}'}</i>POST /predict</span>
                  <span className="ui-spacer" />
                  <span className="ui-chip ui-chip--plain ui-code__chip">200 OK</span>
                </div>
                <pre className="ui-code__pre"><code>
<span className="ui-code__ln" data-n="1">{'{'}</span>
<span className="ui-code__ln is-mark" data-n="2">  <span className="k">"decision"</span>: <span className="f">"STEP_UP_AUTH"</span>,</span>
<span className="ui-code__ln" data-n="3">  <span className="k">"risk_score"</span>: <span className="n">0.52</span>,</span>
<span className="ui-code__ln" data-n="4">  <span className="k">"uncertainty"</span>: <span className="n">0.008</span>,</span>
<span className="ui-code__ln" data-n="5">  <span className="k">"novelty_flag"</span>: <span className="n">false</span>,</span>
<span className="ui-code__ln" data-n="6">  <span className="k">"tier"</span>: <span className="f">"medium_risk"</span>,</span>
<span className="ui-code__ln" data-n="7">  <span className="k">"costs"</span>: {'{'}</span>
<span className="ui-code__ln" data-n="8">    <span className="k">"expected_loss"</span>: <span className="n">520.0</span>,</span>
<span className="ui-code__ln" data-n="9">    <span className="k">"manual_review_cost"</span>: <span className="n">10.0</span>,</span>
<span className="ui-code__ln" data-n="10">    <span className="k">"net_utility"</span>: <span className="n">-530.0</span></span>
<span className="ui-code__ln" data-n="11">  {'}'},</span>
<span className="ui-code__ln" data-n="12">  <span className="k">"trace"</span>: {'{'}</span>
<span className="ui-code__ln" data-n="13">    <span className="k">"v1_decision"</span>: <span className="f">"STEP_UP_AUTH"</span>,</span>
<span className="ui-code__ln" data-n="14">    <span className="k">"v2_svm_prob"</span>: <span className="n">0.45</span></span>
<span className="ui-code__ln" data-n="15">  {'}'}</span>
<span className="ui-code__ln" data-n="16">{'}'}</span>
                </code></pre>
                <div className="ui-code__hint"><span className="ui-dot" /><span>A missed fraud costs $1,000; a false block $50.</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ---------------------------------------------------------------- versions (tabs-tour) */
const VERSIONS = [
  {
    v: 'V1', tab: 'Route by doubt', people: 101, cost: '$1.14',
    text: 'V1 places each payment on the risk and spread plane and sorts it into five routes. Abstain and escalate still go to a person.',
    rows: { decline: 37, stepup: 10, abstain: 56, escalate: 45, pend: 0 }, approve: 56814,
  },
  {
    v: 'V2', tab: 'Clear abstains', people: 92, cost: '$0.98',
    text: 'A calibrated SVM checks the neighbourhood of each abstained payment and clears it when P(fraud) is under 0.01: 9 of 56.',
    rows: { decline: 37, stepup: 10, abstain: 47, escalate: 45, pend: 0 }, approve: 56823,
  },
  {
    v: 'V3', tab: 'Settle escalations', people: 72, cost: '$0.84',
    text: 'Dempster-Shafer fusion weighs the ensemble, the SVM and Isolation Forest on each escalation, and decides when conflict K is under 0.30: 20 of 45.',
    rows: { decline: 47, stepup: 20, abstain: 47, escalate: 25, pend: 0 }, approve: 56823,
  },
  {
    v: 'V4', tab: 'Explain the rest', people: 0, cost: '$0.71',
    text: 'The last 72 payments are pended with SHAP reason codes, so the issuer’s own rules settle them. Nobody works a queue.',
    rows: { decline: 47, stepup: 20, abstain: 0, escalate: 0, pend: 72 }, approve: 56823,
  },
];
const ROUTE_NAMES: [keyof typeof VERSIONS[0]['rows'], string, boolean][] = [
  ['decline', 'Decline', false], ['stepup', 'Step-up', false], ['abstain', 'Abstain', true], ['escalate', 'Escalate', true], ['pend', 'Pend', false],
];

export const Versions: React.FC = () => (
  <section className="section" id="versions" aria-labelledby="versions-h">
    <div className="wrap">
      <div className="grid grid--top fill">
        <div className="span-5 stack-6">
          <div className="section-head">
            <h2 id="versions-h">V1 to V4, each closing a review queue</h2>
            <p>The same 56,962 test payments, from 101 for a person to none.</p>
          </div>
          <div className="tabs" role="tablist" aria-label="Versions">
            {VERSIONS.map((s, i) => (
              <button key={s.v} type="button" className="tab" role="tab" id={`vt-${i}`} aria-selected={i === 3 ? 'true' : 'false'} aria-controls={`vp-${i} vs-${i}`}>
                {s.v} · {s.tab}
              </button>
            ))}
          </div>
          <div className="vt-panels">
            {VERSIONS.map((s, i) => (
              <div key={s.v} role="tabpanel" id={`vp-${i}`} aria-labelledby={`vt-${i}`} hidden={i !== 3}>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="frame frame--split frame--lit frame--fill span-6 start-7">
          <div className="stage">
            {VERSIONS.map((s, i) => {
              const max = 72;
              return (
                <div key={s.v} id={`vs-${i}`} className="at-corner fit" hidden={i !== 3} style={css({ '--fit-max': '460px', '--ax': '48px', '--ay': '48px' })}>
                  <div className="ui ui-panel vr" role="img" aria-label={`${s.v} on the test set: ${s.people} payments sent to a person, cost ${s.cost} a payment`}>
                    <div className="dr__head">
                      <span className="ui-dots" aria-hidden="true"><i /><i /><i /></span>
                      <span className="dr__crumb">Test set <em>/</em> <b>{s.v}</b></span>
                      <span className="ui-spacer" />
                      <span className="vr__n">56,962 payments</span>
                    </div>
                    <div className="vr__stat">
                      <span className="vr__big">{s.people}</span>
                      <span className="vr__what">sent to a person</span>
                    </div>
                    <ul className="vr__rows">
                      {ROUTE_NAMES.map(([k, name, human]) => (
                        <li key={k} data-empty={s.rows[k] === 0 ? '' : undefined}>
                          <span className="vr__name"><span className="chip-dot" data-route={k} aria-hidden="true" />{name}{human && s.rows[k] > 0 && <em>person</em>}</span>
                          <span className="vr__bar"><i style={css({ '--v': s.rows[k] / max })} data-route={k} /></span>
                          <b>{s.rows[k]}</b>
                        </li>
                      ))}
                    </ul>
                    <div className="vr__foot">
                      <span>Approved, no review <b>{s.approve.toLocaleString('en-US')}</b></span>
                      <span>Cost a payment <b>{s.cost}</b></span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ---------------------------------------------------------------- the statement (word-highlight) */
export const Statement: React.FC = () => (
  <section className="section statement" id="statement" data-moment="word-highlight" aria-label="Why doubt gets its own route">
    <div className="wrap">
      <p className="t-label">Why doubt gets its own route</p>
      <p className="mo-wh__text">
        A fraud model that is unsure should <strong>say so</strong>. MARI blocks a card only when all five models agree it is
        fraud, and sends every doubtful payment to a check that fits the doubt.
      </p>
    </div>
  </section>
);

/* ---------------------------------------------------------------- layers (split-text-left with the lanes diagram) */
const LANES = {
  layout: 'lanes',
  alt: 'A payment with 31 features goes to the five-model ensemble, then to three layers: the SVM second opinion, evidence fusion and SHAP reason codes.',
  input: { label: 'Payment', icon: 'ui:credit-card', sub: '31 features' },
  core: { label: 'Ensemble ×5', icon: 'ui:layers' },
  lanes: [
    { label: 'SVM opinion', icon: 'ui:shield-check', done: true, sub: '9 of 56 cleared' },
    { label: 'Evidence fusion', icon: 'ui:git-merge', done: true, sub: '20 of 45 settled' },
    { label: 'Reason codes', icon: 'ui:list-checks', done: true, sub: '72 pended' },
  ],
};

export const Layers: React.FC = () => (
  <section className="section" id="layers" aria-labelledby="layers-h">
    <div className="wrap">
      <div className="section-head--row">
        <h2 id="layers-h">Three layers settle the doubtful fraud cases</h2>
        <div className="stack-4">
          <p>
            Five bootstrap XGBoost models and an Isolation Forest place each payment. The SVM clears 16% of abstains,
            Dempster-Shafer settles 44% of escalations, and SHAP explains the rest.
          </p>
          <p><a className="link" href="#method">Read the formulas</a></p>
        </div>
      </div>
      <div className="frame frame--lit fill layers-frame">
        <div className="dg" data-diagram={JSON.stringify(LANES)} data-dg-still={PHONE ? '' : undefined} />
      </div>
    </div>
  </section>
);

/* ---------------------------------------------------------------- method (two groups: formulas, thresholds) */
const FORMULAS = [
  { k: 'mean', t: 'Averages the risk of five models', f: 'r̂ = (1/B) · Σᵢ σ(fᵢ(x)),  B = 5', p: 'The mean fraud probability of five XGBoost models, each trained on its own bootstrap sample.' },
  { k: 'spread', t: 'Measures how far they disagree', f: 'û = √( 1/(B−1) · Σᵢ (σ(fᵢ(x)) − r̂)² )', p: 'Above 0.02 the models disagree, and the payment counts as doubtful.' },
  { k: 'fuse', t: 'Combines three sources of evidence', f: 'm₁₂(A) = Σ_{B∩C=A} m₁(B)·m₂(C) / (1 − K)', p: 'Dempster’s rule fuses the ensemble, the SVM and Isolation Forest into one belief.' },
  { k: 'conflict', t: 'Measures conflict between them', f: 'K = Σ_{B∩C=∅} m₁(B)·m₂(C)', p: 'At 0.30 or more the sources conflict, and the payment is pended.' },
];
const THRESHOLDS = [
  ['Approve below', 'T_approve', '0.30', 'Risk under it is approved when the models agree.'],
  ['Block from', 'T_block', '0.80', 'Risk from it is declined when the models agree.'],
  ['Doubt from', 'U', '0.02', 'Model spread from it marks a payment as doubtful.'],
  ['Novel below', 'T_novelty', '−0.08', 'An Isolation Forest score under it flags a new pattern.'],
  ['SVM clears below', 'T_svm', '0.01', 'An abstained payment under it is approved.'],
  ['Conflict from', 'K', '0.30', 'Dempster-Shafer conflict from it pends the payment.'],
];

const FormulaPicture: React.FC<{ kind: string }> = ({ kind }) => (
  <svg className="fp" viewBox="0 0 160 120" role="img" aria-label={{
    mean: 'Five model scores and their mean',
    spread: 'Five model scores spread around their mean',
    fuse: 'Three sources of evidence combined into one belief',
    conflict: 'A conflict gauge with its 0.30 threshold',
  }[kind]}>
    {kind === 'mean' && <>
      {[78, 70, 84, 74, 80].map((h, i) => <rect key={i} x={22 + i * 24} y={104 - h} width={14} height={h} rx={2} className="ink" />)}
      <line x1={14} x2={146} y1={27} y2={27} className="acc" />
    </>}
    {kind === 'spread' && <>
      <line x1={14} x2={146} y1={70} y2={70} className="axis" />
      {[44, 62, 80, 100, 118].map((x, i) => <circle key={i} cx={x} cy={70} r={6} className="ink" />)}
      <path d="M44 44 V36 H118 V44" className="acc-ln" />
      <line x1={81} x2={81} y1={36} y2={96} className="acc" />
    </>}
    {kind === 'fuse' && <>
      {[24, 60, 96].map((y, i) => <circle key={i} cx={26} cy={y} r={9} className="ink" />)}
      {[24, 60, 96].map((y, i) => <path key={i} d={`M35 ${y} C 80 ${y}, 90 60, 122 60`} className="ln" />)}
      <circle cx={132} cy={60} r={13} className="acc-fill" />
    </>}
    {kind === 'conflict' && <>
      <rect x={14} y={54} width={132} height={12} rx={3} className="track" />
      <rect x={14} y={54} width={32} height={12} rx={3} className="ink" />
      <line x1={14 + 132 * 0.3} x2={14 + 132 * 0.3} y1={40} y2={80} className="acc" />
      <text x={14 + 132 * 0.3} y={98} textAnchor="middle">0.30</text>
    </>}
  </svg>
);

export const Method: React.FC = () => (
  <section className="section ground-surface" id="method" style={css({ '--hm': 2 })} data-moment="line-carries-colour" data-moment-opts='{"from": "base"}' aria-labelledby="method-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="method-h">The fraud scoring method in four formulas</h2>
      </div>
      <div className="grid">
        {FORMULAS.map(x => (
          <article key={x.t} className="card m-nolift span-6 formula">
            <div className="formula__text">
              <h3 className="t-card">{x.t}</h3>
              <p className="formula__f">{x.f}</p>
              <p className="formula__p">{x.p}</p>
            </div>
            <div className="panel formula__panel"><FormulaPicture kind={x.k} /></div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* the plane with its thresholds drawn on it, beside the six values */
const ThresholdPlane: React.FC = () => {
  const X = (r: number) => 48 + r * 344, Y = (u: number) => 24 + (1 - u / 0.05) * 272;
  return (
    <svg className="tp" viewBox="0 0 420 340" aria-hidden="true">
      <rect x={X(0)} y={Y(0.02)} width={X(0.3) - X(0)} height={Y(0) - Y(0.02)} data-zone="approve" />
      <rect x={X(0)} y={Y(0.05)} width={X(0.3) - X(0)} height={Y(0.02) - Y(0.05)} data-zone="abstain" />
      <rect x={X(0.3)} y={Y(0.05)} width={X(0.8) - X(0.3)} height={Y(0) - Y(0.05)} data-zone="stepup" />
      <rect x={X(0.8)} y={Y(0.02)} width={X(1) - X(0.8)} height={Y(0) - Y(0.02)} data-zone="decline" />
      <rect x={X(0.8)} y={Y(0.05)} width={X(1) - X(0.8)} height={Y(0.02) - Y(0.05)} data-zone="escalate" />
      <g className="tp__lines">
        <line x1={X(0.3)} x2={X(0.3)} y1={Y(0.05)} y2={Y(0)} />
        <line x1={X(0.8)} x2={X(0.8)} y1={Y(0.05)} y2={Y(0)} />
        <line x1={X(0)} x2={X(1)} y1={Y(0.02)} y2={Y(0.02)} />
      </g>
      <g className="tp__axis">
        <line x1={X(0)} x2={X(1)} y1={Y(0)} y2={Y(0)} />
        <line x1={X(0)} x2={X(0)} y1={Y(0.05)} y2={Y(0)} />
        <text x={X(0.3)} y={Y(0) + 22} textAnchor="middle">0.30</text>
        <text x={X(0.8)} y={Y(0) + 22} textAnchor="middle">0.80</text>
        <text x={X(0) - 8} y={Y(0.02) + 4} textAnchor="end">0.02</text>
      </g>
      <g className="tp__labels">
        <text x={X(0) + 10} y={Y(0) - 12}>Approve</text>
        <text x={X(0) + 10} y={Y(0.05) + 22}>Abstain</text>
        <text x={X(0.3) + 10} y={Y(0.05) + 22}>Step-up</text>
        <text x={X(0.8) + 8} y={Y(0) - 12}>Decline</text>
        <text x={X(0.8) + 8} y={Y(0.05) + 22}>Escalate</text>
      </g>
    </svg>
  );
};

export const Thresholds: React.FC = () => (
  <section className="section ground-surface" id="thresholds" aria-labelledby="thresholds-h">
    <div className="wrap">
      <div className="grid grid--top fill">
        <div className="span-5 stack-6">
          <h2 id="thresholds-h">6 thresholds set every fraud route</h2>
          <p className="t-lead thr-lead">Isotonic calibration lines the risk up with real fraud rates. It cut the ensemble’s Brier score by 74.4%.</p>
          <ul className="rows thr">
            {THRESHOLDS.map(([n, sym, v, p]) => (
              <li key={sym}><span className="rows__name">{n} <code>{sym}</code></span><span className="rows__value">{v}</span></li>
            ))}
          </ul>
        </div>
        <div className="frame frame--lit frame--fill span-6 start-7 tp-frame" role="img" aria-label="The risk and model spread plane: approve under risk 0.30, decline from 0.80, doubt from spread 0.02">
          <ThresholdPlane />
        </div>
      </div>
    </div>
  </section>
);

/* ---------------------------------------------------------------- results under embargo */
const LOCKED = [
  { t: 'Ablation, V1 to V4', p: 'Precision, recall and F1 for each version.', where: 'Table 3' },
  { t: 'Significance test', p: 'McNemar’s test of V4 against plain XGBoost.', where: 'Section 5.2' },
  { t: 'ROC curves', p: 'Confusion matrices and ROC curves per version.', where: 'Figures 4 to 7' },
  { t: 'Feature ranking', p: 'A SHAP beeswarm for V1 to V28 and Amount.', where: 'Figure 9' },
];

// a closed figure: ROC curves for four versions, blurred until the paper is out
const LockedChart: React.FC = () => (
  <svg className="lock__chart" viewBox="0 0 240 240" role="img" aria-label="ROC curves for the four versions, blurred until the paper is accepted">
    <path d="M24 216 L216 24" className="dash" />
    <path d="M24 216 C 30 70, 80 40, 216 30" />
    <path d="M24 216 C 34 90, 90 52, 216 34" />
    <path d="M24 216 C 40 110, 100 64, 216 40" />
    <path d="M24 216 C 50 130, 110 78, 216 46" />
    <path d="M24 24 V216 H216" className="axis" />
  </svg>
);

export const Results: React.FC = () => (
  <section className="section" id="results" aria-labelledby="results-h">
    <div className="wrap">
      <div className="grid grid--top">
        <div className="span-5 stack-6">
          <h2 id="results-h">Full results publish after IEEE Access review</h2>
          <p className="t-lead results-lead">The paper is in double-blind review, so these four parts stay closed until it is accepted.</p>
          <ul className="rows">
            {LOCKED.map(x => (
              <li key={x.t}><span className="rows__name">{x.t}</span><p>{x.p}</p><span className="rows__value">{x.where}</span></li>
            ))}
          </ul>
        </div>
        <div className="frame frame--square frame--lit span-6 start-7 lock">
          <LockedChart />
          <span className="lock__badge" aria-hidden="true">
            <svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" /></svg>
          </span>
        </div>
      </div>
    </div>
  </section>
);

/* ---------------------------------------------------------------- author and citation */
const BIBTEX = `@article{kumar2026knowing,
  title   = {Knowing When Not to Decide: A Two-Dimensional
             Uncertainty Framework for Credit Card
             Fraud Detection},
  author  = {Kumar, Devansh},
  journal = {IEEE Access},
  year    = {2026},
  note    = {Under review}
}`;

export const Author: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(BIBTEX); setCopied(true); setTimeout(() => setCopied(false), 2400); } catch { setCopied(false); }
  };
  return (
    <section className="section" id="author" aria-labelledby="author-h">
      <div className="wrap">
        <div className="section-head--row">
          <h2 id="author-h">Built by Devansh Kumar at Bennett University</h2>
          <div className="stack-4">
            <p>
              Devansh works on uncertainty, decision theory and cost-aware classification. He studies computer science
              at Bennett University and is an IEEE Student Member.
            </p>
            <p><a className="link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Contact Devansh on LinkedIn</a></p>
          </div>
        </div>
        <div className="frame frame--lit fill cite-frame">
          <div className="stage">
            <div className="at-rise fit" style={css({ '--fit-max': '640px', '--ax': '48px', '--ay': '48px', '--ay-sm': '24px' })}>
              <div className="ui ui-panel ui-code cite">
                <div className="ui-code__tabs">
                  <span className="ui-code__tab is-on"><i className="ui-code__lang">bib</i><span className="cite__file">kumar2026knowing.bib</span></span>
                  <span className="ui-spacer" />
                  <button type="button" className="ws-btn" onClick={copy}>{copied ? 'Copied' : 'Copy the citation'}</button>
                </div>
                <pre className="ui-code__pre"><code>{BIBTEX.split('\n').map((l, i) => <span key={i} className="ui-code__ln" data-n={i + 1}>{l}{'\n'}</span>)}</code></pre>
                <p className="sr-only" role="status">{copied ? 'The citation is copied' : ''}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------------------------------------------------------------- questions */
const FAQ = [
  ['Does the workstation run the real fraud model?', 'When the scoring API answers, yes: it calls the trained models. If the API is away, it switches to a sandbox with fixed answers for the six scenarios, and its status says Sandbox.'],
  ['Which card data trained the models?', 'The Kaggle credit card fraud dataset: 284,807 card payments, 492 of them fraud (0.172%). V1 to V28 are its PCA features.'],
  ['Why not one fraud score and a cut-off?', 'One score cannot tell a confident 0.5 from a confused one. MARI also measures how far five models disagree, so doubt gets a route of its own.'],
  ['What happens to a pended card payment?', 'It is held with SHAP reason codes such as V14 +0.88, so the issuer’s own rules can settle it without a person reading it.'],
  ['How long did the fraud research take?', 'Five phases from Q3 2025 to Q3 2026: data cleaning, a calibrated baseline, the V1 abstention engine, the V2 and V3 layers, then V4.'],
];

export const Faq: React.FC = () => (
  <section className="section" id="faq" style={css({ '--hm': 2 })} aria-labelledby="faq-h">
    <div className="wrap">
      <div className="grid grid--top">
        <div className="span-5 stack-6">
          <h2 id="faq-h">Questions</h2>
          <p className="t-lead">About the engine, the data and the paper.</p>
          <ul className="where">
            <li><a href={GITHUB} target="_blank" rel="noopener noreferrer"><span className="ic-tile ic-tile--48 ic-tile--wide"><img className="ic" src="/assets/icons/github.svg" alt="" /></span><span>See the code on GitHub</span></a></li>
            <li><a href="https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud" target="_blank" rel="noopener noreferrer"><span className="ic-tile ic-tile--48 ic-tile--wide"><img className="ic" src="/assets/icons/kaggle.svg" alt="" /></span><span>See the dataset on Kaggle</span></a></li>
            <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><span className="ic-tile ic-tile--48 ic-tile--wide"><img className="ic" src="/assets/icons/linkedin.svg" alt="" /></span><span>Message the author</span></a></li>
          </ul>
        </div>
        <div className="faq span-6 start-7">
          {FAQ.map(([q, a]) => (
            <div key={q} className="faq__item"><h3>{q}</h3><p>{a}</p></div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
