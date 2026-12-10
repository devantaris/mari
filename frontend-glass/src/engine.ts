// Scoring for the workstation: calls the live API when it answers, else the sandbox below.
import { generateRandomTransaction, PRESETS } from './utils/math';
import type { Version, HistoryItem } from './store/useStore';

export type Route =
  | 'APPROVE' | 'STEP_UP_AUTH' | 'ABSTAIN' | 'ESCALATE_INVEST' | 'DECLINE' | 'AUTO_DECLINE' | 'PEND' | string;

export interface Diagnostic {
  v2_svm_prob?: number;
  v2_resolved?: boolean;
  v3_belief?: number;
  v3_ignorance?: number;
  v3_conflict?: number;
  v4_reason_code?: string | null;
  v4_shap_contributions?: { feature: string; value: number }[];
}

interface Result {
  decision: Route;
  probability: number;
  uncertainty: number;
  anomaly_score: number;
  diagnostic: Diagnostic;
}

export type PresetKey = 'approve' | 'stepup' | 'abstain' | 'escalate' | 'decline' | 'pend';

export const PRESET_LIST: { key: PresetKey; label: string }[] = [
  { key: 'approve', label: 'Approve' },
  { key: 'stepup', label: 'Step-up' },
  { key: 'abstain', label: 'Abstain' },
  { key: 'escalate', label: 'Escalate' },
  { key: 'decline', label: 'Decline' },
  { key: 'pend', label: 'Pend' },
];

// Fixed sandbox answers, so each scenario always shows its own route when the API is away.
const PRESET_RESULTS: Record<PresetKey, Result> = {
  approve: {
    decision: 'APPROVE', probability: 0.04, uncertainty: 0.003, anomaly_score: 0.05,
    diagnostic: { v2_svm_prob: 0.002, v2_resolved: false, v3_belief: 0.96, v3_ignorance: 0.02, v3_conflict: 0.02, v4_reason_code: null, v4_shap_contributions: [] },
  },
  stepup: {
    decision: 'STEP_UP_AUTH', probability: 0.52, uncertainty: 0.008, anomaly_score: -0.01,
    diagnostic: { v2_svm_prob: 0.45, v2_resolved: false, v3_belief: 0.55, v3_ignorance: 0.1, v3_conflict: 0.35, v4_reason_code: null, v4_shap_contributions: [] },
  },
  abstain: {
    decision: 'ABSTAIN', probability: 0.11, uncertainty: 0.031, anomaly_score: 0.02,
    diagnostic: { v2_svm_prob: 0.008, v2_resolved: true, v3_belief: 0.12, v3_ignorance: 0.6, v3_conflict: 0.28, v4_reason_code: 'HIGH_UNCERTAINTY_ABSTAIN', v4_shap_contributions: [{ feature: 'V4', value: 0.21 }, { feature: 'Amount', value: -0.09 }] },
  },
  escalate: {
    decision: 'ESCALATE_INVEST', probability: 0.73, uncertainty: 0.034, anomaly_score: -0.11,
    diagnostic: { v2_svm_prob: 0.68, v2_resolved: false, v3_belief: 0.71, v3_ignorance: 0.05, v3_conflict: 0.24, v4_reason_code: 'NOVEL_PATTERN_ESCALATE', v4_shap_contributions: [{ feature: 'V17', value: -0.91 }, { feature: 'V14', value: 0.55 }] },
  },
  decline: {
    decision: 'DECLINE', probability: 0.93, uncertainty: 0.007, anomaly_score: -0.19,
    diagnostic: { v2_svm_prob: 0.91, v2_resolved: false, v3_belief: 0.93, v3_ignorance: 0.02, v3_conflict: 0.05, v4_reason_code: 'HIGH_RISK_DECLINE', v4_shap_contributions: [{ feature: 'V17', value: -1.42 }, { feature: 'V14', value: 0.88 }, { feature: 'V12', value: -0.67 }] },
  },
  pend: {
    decision: 'PEND', probability: 0.38, uncertainty: 0.041, anomaly_score: -0.05,
    diagnostic: { v2_svm_prob: 0.03, v2_resolved: true, v3_belief: 0.41, v3_ignorance: 0.35, v3_conflict: 0.24, v4_reason_code: 'PEND_UNRESOLVED', v4_shap_contributions: [{ feature: 'V10', value: 0.33 }, { feature: 'V4', value: -0.18 }] },
  },
};

function sandboxRandom(version: Version): Result {
  const prob = Math.random();
  const std = Math.random() * 0.05;
  const anomaly = Math.random() * 0.2 - 0.1;
  const coin = (p: number) => Math.random() > p;
  let decision: Route = 'APPROVE';
  if (version === 'V1') {
    if (prob < 0.3) decision = std >= 0.02 ? 'ABSTAIN' : 'APPROVE';
    else if (prob >= 0.8) decision = std >= 0.02 ? 'ESCALATE_INVEST' : 'DECLINE';
    else decision = 'STEP_UP_AUTH';
  } else if (version === 'V2') {
    if (prob < 0.3) decision = std >= 0.02 ? (coin(0.5) ? 'APPROVE' : 'STEP_UP_AUTH') : 'APPROVE';
    else if (prob >= 0.8) decision = std >= 0.02 ? 'ESCALATE_INVEST' : 'DECLINE';
    else decision = 'STEP_UP_AUTH';
  } else if (version === 'V3') {
    if (prob < 0.3) decision = std >= 0.02 ? (coin(0.5) ? 'APPROVE' : 'STEP_UP_AUTH') : 'APPROVE';
    else if (prob >= 0.8) decision = std >= 0.02 ? (coin(0.6) ? 'AUTO_DECLINE' : 'STEP_UP_AUTH') : 'DECLINE';
    else decision = 'STEP_UP_AUTH';
  } else {
    if (prob < 0.3) decision = std >= 0.02 ? (coin(0.5) ? 'APPROVE' : 'STEP_UP_AUTH') : 'APPROVE';
    else if (prob >= 0.8) decision = std >= 0.02 ? (coin(0.6) ? 'DECLINE' : 'STEP_UP_AUTH') : 'DECLINE';
    else decision = coin(0.5) ? 'PEND' : 'STEP_UP_AUTH';
  }
  return {
    decision, probability: prob, uncertainty: std, anomaly_score: anomaly,
    diagnostic: {
      v2_svm_prob: Math.random() * 0.05,
      v2_resolved: std >= 0.02 && prob < 0.3,
      v3_belief: Math.random(),
      v3_ignorance: Math.random() * 0.1,
      v3_conflict: Math.random() * 0.3,
      v4_reason_code: 'HIGH_UNCERTAINTY_V4',
      v4_shap_contributions: [
        { feature: 'V17', value: -0.85 },
        { feature: 'V14', value: 0.42 },
        { feature: 'Amount', value: -0.12 },
      ],
    },
  };
}

export async function checkApi(): Promise<boolean> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return false;
    await res.json();
    return true;
  } catch {
    return false;
  }
}

export async function score(
  version: Version,
  live: boolean,
  preset?: PresetKey,
): Promise<HistoryItem> {
  const features = preset ? PRESETS[preset] : generateRandomTransaction();
  let data: Result;
  if (live) {
    const res = await fetch(`/api/predict?version=${version}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ features }),
    });
    if (!res.ok) throw new Error('The scoring API returned an error. Try again, or reload to use the sandbox.');
    data = await res.json();
  } else {
    data = preset ? PRESET_RESULTS[preset] : sandboxRandom(version);
  }
  return {
    id: `TX-${Math.floor(100000 + Math.random() * 900000)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    amount: features[29],
    risk: data.probability,
    uncertainty: data.uncertainty,
    version,
    finalBucket: data.decision,
    features,
    novelty: data.anomaly_score,
    diagnostic: data.diagnostic || {},
    scenario: preset ? PRESET_LIST.find(p => p.key === preset)!.label : 'Random',
  };
}

// The route's plain name and its state colour (data-route on a chip; page.css holds the colours).
export function routeInfo(route: string | null): { label: string; key: string } {
  switch (route) {
    case 'APPROVE': case 'AUTO_APPROVE': return { label: 'Approve', key: 'approve' };
    case 'STEP_UP_AUTH': case 'STEP_UP': return { label: 'Step-up', key: 'stepup' };
    case 'ABSTAIN': return { label: 'Abstain', key: 'abstain' };
    case 'ESCALATE': case 'ESCALATE_INVEST': case 'HUMAN_ESCALATE': return { label: 'Escalate', key: 'escalate' };
    case 'DECLINE': case 'AUTO_DECLINE': case 'BLOCK': return { label: 'Decline', key: 'decline' };
    case 'PEND': return { label: 'Pend', key: 'pend' };
    default: return { label: route || 'None', key: 'none' };
  }
}
