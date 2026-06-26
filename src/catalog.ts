import type { Control } from './types.js';

export const PROJECT_NAME = 'aws-kendra-bedrock-query-planner';
export const AWS_SERVICE_FOCUS = 'Amazon Kendra and Amazon Bedrock';
export const DOMAIN = 'enterprise-rag-planning';

export const DEFAULT_CONTROLS: Control[] = [
  { name: 'intent-classification', weight: 30, requiredTags: ["intent","classification"] },
  { name: 'metadata-filtering', weight: 25, requiredTags: ["metadata","filter"] },
  { name: 'citation-gate', weight: 30, requiredTags: ["citation","source"] },
  { name: 'fallback-policy', weight: 15, requiredTags: ["fallback"] }
];

export const RECOMMENDATIONS = [
  'Make the deterministic gate run in CI before deployment.',
  'Keep AWS and Bedrock calls behind adapters so tests remain fast and credential-free.',
  'Emit structured audit events for every blocked or manually reviewed workload.',
  'Review control weights during architecture reviews instead of burying them in prompts.'
];
