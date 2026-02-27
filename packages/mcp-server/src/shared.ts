/**
 * Shared types and utilities (inlined from @figma-pilot/shared)
 */

// Operation types
export type OperationType =
  | 'status'
  | 'query'
  | 'create'
  | 'modify'
  | 'delete'
  | 'append'
  | 'list-components'
  | 'to-component'
  | 'create-variants'
  | 'instantiate'
  | 'accessibility'
  | 'bind-token'
  | 'create-token'
  | 'sync-tokens'
  | 'export';

export interface BridgeRequest {
  id: string;
  operation: OperationType;
  params: Record<string, unknown>;
}

export interface BridgeResponse {
  id: string;
  success: boolean;
  data?: unknown;
  error?: string;
}

// Bridge configuration
export const BRIDGE_CONFIG = {
  DEFAULT_PORT: 38451,
  DEFAULT_HOST: 'localhost',
  TIMEOUT_MS: 10000,
  PING_INTERVAL_MS: 5000,
  HEALTH_TTL_MS: 15000,
  MAX_QUEUE: 100,
  MAX_PENDING: 100,
  MAX_BODY_BYTES: 1_000_000,
};

// Generate unique request ID
export function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}