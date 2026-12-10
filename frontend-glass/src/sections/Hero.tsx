import React from 'react';
import { MAIN_ACTION } from './Chrome';

const css = (o: Record<string, string | number>) => o as React.CSSProperties;

// The decline scenario as the engine returns it: a one-cent card test, all five models in agreement.
const DecisionRecord: React.FC = () => (
  <div className="ui ui-panel dr" role="img" aria-label="A decision record: a $0.01 payment declined at risk 0.93 with model spread 0.007, and its three SHAP reason codes">
    <div className="dr__head">
      <span className="ui-dots" aria-hidden="true"><i /><i /><i /></span>
      <span className="dr__crumb">Decisions <em>/</em> <b>TX-731942</b></span>
      <span className="ui-spacer" />
      <span className="chip" data-route="decline">Decline</span>
    </div>
    <dl className="dr__facts">
      <div><dt>Amount</dt><dd>$0.01</dd></div>
      <div><dt>Engine</dt><dd>V4</dd></div>
      <div><dt>Novelty</dt><dd>−0.19</dd></div>
    </dl>
    <div className="dr__meter">
      <div className="dr__meter-row"><span>Fraud risk</span><b>0.93</b></div>
      <div className="dr__bar"><i style={css({ '--v': 0.93 })} /><s style={css({ '--at': 0.3 })} /><s style={css({ '--at': 0.8 })} /></div>
    </div>
    <div className="dr__meter">
      <div className="dr__meter-row"><span>Model spread σ</span><b>0.007</b></div>
      <div className="dr__bar dr__bar--ink"><i style={css({ '--v': 0.14 })} /><s style={css({ '--at': 0.4 })} /></div>
    </div>
    <div className="dr__section">
      <span className="dr__label">Reason codes, SHAP</span>
      <div className="dr__shap">
        <span>V17</span><i style={css({ '--v': 1 })} data-sign="neg" /><b>−1.42</b>
        <span>V14</span><i style={css({ '--v': 0.62 })} data-sign="pos" /><b>+0.88</b>
        <span>V12</span><i style={css({ '--v': 0.47 })} data-sign="neg" /><b>−0.67</b>
        <span>V10</span><i style={css({ '--v': 0.3 })} data-sign="neg" /><b>−0.42</b>
        <span>Amount</span><i style={css({ '--v': 0.12 })} data-sign="pos" /><b>+0.17</b>
      </div>
    </div>
    <div className="dr__section">
      <span className="dr__label">Costs</span>
      <dl className="dr__costs">
        <div><dt>Expected loss</dt><dd>$930.00</dd></div>
        <div><dt>Review cost</dt><dd>$0.00</dd></div>
        <div><dt>Net utility</dt><dd>−$930.00</dd></div>
      </dl>
    </div>
    <div className="dr__section">
      <span className="dr__label">Trace</span>
      <ol className="dr__trace">
        <li>V1 Decline</li><li>V2 Decline</li><li>V3 Decline</li><li>V4 Decline</li>
      </ol>
    </div>
    <div className="dr__foot"><span className="dr__ok" aria-hidden="true" />All five models agree, so the block is automatic</div>
  </div>
);

export const Hero: React.FC = () => (
  <section className="hero hero--split" data-enter aria-labelledby="hero-h">
    <div className="wrap">
      <div className="hero-text grid hero__grid">
        <div className="hero__text span-5">
          <p className="hero__kicker"><span className="dot" aria-hidden="true" />Under review at IEEE Access, 2026</p>
          <h1 id="hero-h">Fraud scoring that measures its doubt</h1>
          <p className="hero__lead">
            Five models score each payment. MARI reads the risk and how far the models disagree, then approves,
            challenges, pends or declines it.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href="#workstation">{MAIN_ACTION}</a>
            <a className="btn btn--secondary" href="#method">Read the method</a>
          </div>
          <dl className="hero-facts">
            <div><dt>Test payments</dt><dd data-m-count>56,962</dd></div>
            <div><dt>ROC-AUC</dt><dd>0.9851</dd></div>
            <div><dt>Sent to a person</dt><dd>0%</dd></div>
          </dl>
        </div>
        <div className="hero__media span-6 start-7 frame" data-visual data-fx="gradient-mesh" data-fx-seed="7">
          <div className="stage stage--fade-b">
            <div className="at-corner fit to-edge" style={css({ '--fit-max': '500px', '--ax': '48px', '--ay': '48px', '--ay-sm': '20px' })}>
              <DecisionRecord />
            </div>
          </div>
          <div className="ly-float">
            <div className="ly-float__row"><span className="ly-live">Pend, V4</span><span>TX-208815</span></div>
            <div className="ly-float__title">$120.00 held with two reason codes</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
