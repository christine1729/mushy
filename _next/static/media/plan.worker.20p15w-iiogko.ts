/// <reference lib="webworker" />
/**
 * Runs the trail agent's planRoutes off the main thread (the planner's default search budget is
 * ~1.2 s). Functions can't cross the worker boundary, so the caller sends the cell-score table and
 * unit-status lookup as plain data; the worker fetches + caches the graph itself.
 */
import { planRoutes } from '../routing';
import type { AccessStatus, PlanOptions, TrailGraph } from '../routing';
import type { PlanRequest, PlanResponse } from './client';

const graphs = new Map<string, Promise<TrailGraph>>();
function graph(url: string) {
  let p = graphs.get(url);
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`trail graph HTTP ${r.status}`);
      return r.json() as Promise<TrailGraph>;
    });
    p.catch(() => graphs.delete(url));
    graphs.set(url, p);
  }
  return p;
}

self.onmessage = async (ev: MessageEvent<PlanRequest>) => {
  const req = ev.data;
  const t0 = performance.now();
  try {
    const g = await graph(req.graphUrl);
    const scores = new Map(req.cellScores);
    const opts: PlanOptions = {
      ...req.opts,
      cellScore: (h) => scores.get(h) ?? 0,
      unitStatus: (u) => ((u && req.unitStatus[u]) || req.fallbackStatus) as AccessStatus,
    };
    const routes = planRoutes(g, opts);
    const msg: PlanResponse = { id: req.id, ok: true, routes, ms: performance.now() - t0 };
    (self as unknown as Worker).postMessage(msg);
  } catch (e) {
    const msg: PlanResponse = { id: req.id, ok: false, error: e instanceof Error ? e.message : String(e), ms: performance.now() - t0 };
    (self as unknown as Worker).postMessage(msg);
  }
};
