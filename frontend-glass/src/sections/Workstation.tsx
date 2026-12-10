import React, { useEffect, useRef, useState } from 'react';
import { useStore, Version, HistoryItem } from '../store/useStore';
import { checkApi, score, PRESET_LIST, PresetKey, routeInfo } from '../engine';

const css = (o: Record<string, string | number>) => o as React.CSSProperties;
const VERSIONS: Version[] = ['V1', 'V2', 'V3', 'V4'];
const SEED: PresetKey[] = ['approve', 'stepup', 'abstain', 'escalate', 'pend', 'decline'];

const fmtMoney = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const signed = (n: number, d = 2) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(d)}`;

/* ---------------------------------------------------------------- the plane */
const W = 440, H = 280, PAD_L = 44, PAD_B = 28, PAD_T = 12, PAD_R = 12;
const U_MAX = 0.05;
const px = (risk: number) => PAD_L + Math.min(Math.max(risk, 0), 1) * (W - PAD_L - PAD_R);
const py = (u: number) => PAD_T + (1 - Math.min(Math.max(u, 0), U_MAX) / U_MAX) * (H - PAD_T - PAD_B);

const Plane: React.FC<{ items: HistoryItem[]; selected: HistoryItem | null }> = ({ items, selected }) => {
  const x3 = px(0.3), x8 = px(0.8), yU = py(0.02), x0 = px(0), x1 = px(1), yTop = py(U_MAX), yBot = py(0);
  return (
    <svg className="ws-plane" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={selected ? `Risk ${selected.risk.toFixed(2)} against model spread ${selected.uncertainty.toFixed(3)}: route ${routeInfo(selected.finalBucket).label}` : 'The risk and model spread plane'}>
      <rect x={x0} y={yU} width={x3 - x0} height={yBot - yU} data-zone="approve" />
      <rect x={x0} y={yTop} width={x3 - x0} height={yU - yTop} data-zone="abstain" />
      <rect x={x3} y={yTop} width={x8 - x3} height={yBot - yTop} data-zone="stepup" />
      <rect x={x8} y={yU} width={x1 - x8} height={yBot - yU} data-zone="decline" />
      <rect x={x8} y={yTop} width={x1 - x8} height={yU - yTop} data-zone="escalate" />
      <g className="ws-plane__labels">
        <text x={x0 + 8} y={yBot - 8}>Approve</text>
        <text x={x0 + 8} y={yTop + 16}>Abstain</text>
        <text x={x3 + 8} y={yTop + 16}>Step-up</text>
        <text x={x8 + 8} y={yBot - 8}>Decline</text>
        <text x={x8 + 8} y={yTop + 16}>Escalate</text>
      </g>
      <g className="ws-plane__lines">
        <line x1={x3} x2={x3} y1={yTop} y2={yBot} />
        <line x1={x8} x2={x8} y1={yTop} y2={yBot} />
        <line x1={x0} x2={x1} y1={yU} y2={yU} />
      </g>
      <g className="ws-plane__axis">
        <line x1={x0} x2={x1} y1={yBot} y2={yBot} />
        <line x1={x0} x2={x0} y1={yTop} y2={yBot} />
        {[0, 0.3, 0.8, 1].map(t => <text key={t} x={px(t)} y={H - 8} textAnchor="middle">{t === 0 || t === 1 ? t.toFixed(0) : t.toFixed(1)}</text>)}
        {[0, 0.02, 0.05].map(t => <text key={t} x={x0 - 6} y={py(t) + 4} textAnchor="end">{t === 0 ? '0' : t.toFixed(2)}</text>)}
      </g>
      <g className="ws-plane__pts">
        {items.filter(i => i !== selected).map(i => <circle key={i.id} cx={px(i.risk)} cy={py(i.uncertainty)} r={4} />)}
      </g>
      {selected && (
        <g className="ws-plane__sel">
          <circle cx={px(selected.risk)} cy={py(selected.uncertainty)} r={11} className="ring" />
          <circle cx={px(selected.risk)} cy={py(selected.uncertainty)} r={5.5} />
        </g>
      )}
    </svg>
  );
};

/* ---------------------------------------------------------------- the open item */
const OpenItem: React.FC<{ item: HistoryItem | null; items: HistoryItem[]; version: Version }> = ({ item, items, version }) => {
  if (!item) {
    return (
      <div className="ws-open ws-open--empty">
        <Plane items={[]} selected={null} />
        <p className="ws-hint">Scoring the six scenarios…</p>
      </div>
    );
  }
  const r = routeInfo(item.finalBucket);
  const d = item.diagnostic || {};
  const v = item.version;
  const shap = d.v4_shap_contributions || [];
  const max = Math.max(0.01, ...shap.map(s => Math.abs(s.value)));
  return (
    <div className="ws-open">
      <div className="dr__head">
        <span className="dr__crumb">Decisions <em>/</em> <b>{item.id}</b></span>
        <span className="ui-spacer" />
        <span className="chip" data-route={r.key}>{r.label}</span>
      </div>
      <dl className="dr__facts">
        <div><dt>Scenario</dt><dd>{item.scenario}</dd></div>
        <div><dt>Amount</dt><dd>{fmtMoney(item.amount)}</dd></div>
        <div><dt>Engine</dt><dd>{v}</dd></div>
        <div><dt>Scored</dt><dd>{item.timestamp}</dd></div>
      </dl>
      <div className="ws-body">
      <div className="ws-plot"><Plane items={items} selected={item} /></div>
      <div className="ws-side">
      <dl className="ws-quant">
        <div><dt>Fraud risk</dt><dd>{(item.risk * 100).toFixed(1)}%</dd></div>
        <div><dt>Model spread σ</dt><dd>{item.uncertainty.toFixed(4)}</dd></div>
        <div><dt>Novelty</dt><dd>{signed(item.novelty, 3)}</dd></div>
      </dl>
      <ul className="ws-audit">
        <li><span>V2 SVM second opinion</span><b>{v !== 'V1' && d.v2_svm_prob !== undefined ? `P(fraud) ${d.v2_svm_prob.toFixed(3)}` : 'Not used in V1'}</b></li>
        <li><span>V3 Dempster-Shafer</span><b>{(v === 'V3' || v === 'V4') && d.v3_belief !== undefined ? `Belief ${d.v3_belief.toFixed(2)}, K ${(d.v3_conflict ?? 0).toFixed(2)}` : `Not used in ${v}`}</b></li>
        <li><span>V4 reason code</span><b>{v === 'V4' && d.v4_reason_code ? d.v4_reason_code : v === 'V4' ? 'None needed' : `Not used in ${v}`}</b></li>
      </ul>
      {v === 'V4' && shap.length > 0 && (
        <div className="dr__shap ws-shap">
          {shap.map(s => (
            <React.Fragment key={s.feature}>
              <span>{s.feature}</span>
              <i style={css({ '--v': Math.abs(s.value) / max })} data-sign={s.value >= 0 ? 'pos' : 'neg'} />
              <b>{signed(s.value)}</b>
            </React.Fragment>
          ))}
        </div>
      )}
      </div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- the workstation */
const Workstation: React.FC = () => {
  const { activeVersion, setActiveVersion, history, addHistoryItem, selectedId, select, clearHistory, apiStatus, setApiStatus } = useStore();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const seeded = useRef(false);

  const run = async (preset?: PresetKey, live = useStore.getState().apiStatus === 'connected') => {
    setBusy(true);
    setMessage('');
    try {
      const item = await score(useStore.getState().activeVersion, live, preset);
      addHistoryItem(item);
      setMessage(`${item.id} scored: ${routeInfo(item.finalBucket).label}`);
    } catch (e: any) {
      setMessage(e?.message || 'Scoring failed. Try again.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    (async () => {
      const live = await checkApi();
      setApiStatus(live ? 'connected' : 'disconnected');
      for (const p of SEED) {
        try { addHistoryItem(await score(useStore.getState().activeVersion, live, p)); } catch { /* the log simply starts shorter */ }
      }
      setMessage('');
    })();
  }, [addHistoryItem, setApiStatus]);

  const selected = history.find(h => h.id === selectedId) || history[0] || null;
  const statusLabel = apiStatus === 'connected' ? 'Live API' : apiStatus === 'checking' ? 'Connecting' : 'Sandbox';

  return (
    <div className="ui ui-app app fill ws" data-ui-pause-host>
      <div className="ws-tool">
        <div className="ws-seg" role="group" aria-label="Engine version">
          {VERSIONS.map(v => (
            <button key={v} type="button" aria-pressed={activeVersion === v} onClick={() => setActiveVersion(v)}>{v}</button>
          ))}
        </div>
        <button type="button" className="ws-btn ws-btn--main" onClick={() => run()} disabled={busy}>Score a random payment</button>
        <div className="ws-presets" role="group" aria-label="Scenarios">
          {PRESET_LIST.map(p => (
            <button key={p.key} type="button" className="ws-btn" onClick={() => run(p.key)} disabled={busy}>
              <span className="chip-dot" data-route={p.key} aria-hidden="true" />{p.label}
            </button>
          ))}
        </div>
        <span className="ui-spacer" />
        <span className="ws-status" data-status={apiStatus}><span aria-hidden="true" />{statusLabel}</span>
        <p className="sr-only" role="status">{message}</p>
      </div>
      <div className="app__pane app__pane--list">
        <div className="ws-list">
          <div className="ws-list__head">
            <span>Session log</span>
            <span className="ui-spacer" />
            {history.length > 0 && <button type="button" className="ws-link" onClick={clearHistory}>Clear the log</button>}
          </div>
          <div className="ws-cols" aria-hidden="true"><span>Payment</span><span>Amount</span><span>Route</span></div>
          <ul className="ws-rows">
            {history.map(h => {
              const r = routeInfo(h.finalBucket);
              return (
                <li key={h.id}>
                  <button type="button" className="ws-row" aria-current={selected?.id === h.id ? 'true' : undefined} onClick={() => select(h.id)}>
                    <span className="ws-row__id"><b>{h.id}</b><small>{h.scenario} · {h.version} · {h.timestamp}</small></span>
                    <span className="ws-row__amt">{fmtMoney(h.amount)}</span>
                    <span className="chip" data-route={r.key}>{r.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="app__pane app__pane--open">
        <OpenItem item={selected} items={history} version={activeVersion} />
      </div>
    </div>
  );
};

export const WorkstationSection: React.FC = () => (
  <section className="section" id="workstation" style={{ ['--hm' as string]: 2 } as React.CSSProperties} aria-labelledby="workstation-h">
    <div className="wrap">
      <div className="grid grid--top">
        <h2 id="workstation-h" className="span-5">Score a card payment in the MARI workstation</h2>
        <p className="span-6 start-7 ws-intro">
          Pick a scenario or draw a random payment. The engine returns the fraud risk, the spread between its five
          models and a novelty score, then places the payment on the plane.{' '}<a className="link" href="#thresholds">See the thresholds</a>
        </p>
      </div>
      <Workstation />
    </div>
  </section>
);
