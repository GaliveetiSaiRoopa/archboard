import type { Node, Edge } from '@xyflow/react';
import type { DesignBrief } from './Brief';

export type BoardContent = { nodes: Node[]; edges: Edge[]; brief: DesignBrief };

export type BoardSummary = { id: string; name: string; updatedAt: string };          // = BoardSummary.java
export type BoardResponse = {                                                         // = BoardResponse.java
  id: string; name: string; content: BoardContent;
  version: number; createdAt: string; updatedAt: string;
};

// a special error type for 409, so the UI can react to it differently
export class ConflictError extends Error {}

const BASE = '/api/boards';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });

  if (res.status === 409) throw new ConflictError('Board was modified by someone else');
  if (!res.ok) {
    const problem = await res.json().catch(() => null);           // your ProblemDetail body
    throw new Error(problem?.detail ?? `Request failed (${res.status})`);
  }
  if (res.status === 204) return undefined as T;                    // DELETE has no body
  return res.json();
}

export const api = {
  list: () => request<BoardSummary[]>(BASE),
  get: (id: string) => request<BoardResponse>(`${BASE}/${id}`),
  create: (name: string, content: BoardContent) =>
    request<BoardResponse>(BASE, { method: 'POST', body: JSON.stringify({ name, content }) }),
  update: (id: string, name: string, content: BoardContent, version: number) =>
    request<BoardResponse>(`${BASE}/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ name, content, version }),
    }),
};