import { describe, expect, it } from 'vitest';
import { reviewWorkload } from '../src/engine.js';

const baseInput = {
  workload: 'production-ai-platform',
  objective: 'Validate enterprise-rag-planning release readiness'
};

describe('aws-kendra-bedrock-query-planner', () => {
  it('blocks high-confidence critical operational risk', () => {
    const decision = reviewWorkload({
      ...baseInput,
      signals: [
        {
          id: 'critical-risk',
          source: 'architecture-review',
          severity: 'critical',
          confidence: 0.96,
          evidence: 'Detected missing-citation and missing wrong-intent mitigation.',
          tags: ['missing-citation', 'wrong-intent', 'kendra']
        }
      ]
    });

    expect(decision.decision).toBe('block');
    expect(decision.riskScore).toBeGreaterThanOrEqual(70);
    expect(decision.findings[0]?.signalId).toBe('critical-risk');
  });

  it('passes when low-risk signals cover the expected controls', () => {
    const decision = reviewWorkload({
      ...baseInput,
      signals: [
        {
          id: 'healthy-control-set',
          source: 'ci-gate',
          severity: 'low',
          confidence: 0.8,
          evidence: 'Control evidence is present and reviewed.',
          tags: ["intent","metadata","citation","fallback"]
        }
      ]
    });

    expect(decision.decision).toBe('pass');
    expect(decision.controlCoverage).toBeGreaterThanOrEqual(50);
    expect(decision.riskScore).toBeLessThan(45);
  });

  it('deduplicates repeated signal ids before scoring', () => {
    const decision = reviewWorkload({
      ...baseInput,
      signals: [
        {
          id: 'repeatable-event',
          source: 'event-stream',
          severity: 'medium',
          confidence: 0.7,
          evidence: 'First occurrence should be retained.',
          tags: ['missing-citation']
        },
        {
          id: 'repeatable-event',
          source: 'event-stream',
          severity: 'critical',
          confidence: 1,
          evidence: 'Duplicate occurrence should not inflate risk.',
          tags: ['wrong-intent']
        }
      ]
    });

    expect(decision.findings).toHaveLength(1);
    expect(decision.findings[0]?.severity).toBe('medium');
  });
});
