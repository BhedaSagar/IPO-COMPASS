import { useEffect, useState } from 'react';
import { Compass, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND, type HealthCheckData } from '@ipo-compass/shared';
import { fetchApiHealth } from './lib/api-client';
import { clientEnv } from './lib/env';

type HealthState =
  | { status: 'loading' }
  | { status: 'healthy'; data: HealthCheckData }
  | { status: 'offline'; message: string };

/**
 * Minimal Phase 1 Foundation shell.
 * Confirms React + TypeScript + Tailwind + Motion + Lucide + shared package
 * and connectivity to the Cloudflare Workers Hono health endpoint.
 * Product UI (design system, dashboard, research pages, calculator) starts in Phase 2+.
 */
export function App() {
  const [health, setHealth] = useState<HealthState>({ status: 'loading' });
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function check() {
      setHealth({ status: 'loading' });
      try {
        const result = await fetchApiHealth(controller.signal);
        if (result.ok) {
          setHealth({ status: 'healthy', data: result.data });
        } else {
          setHealth({ status: 'offline', message: result.error.message });
        }
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        setHealth({
          status: 'offline',
          message:
            err instanceof Error
              ? err.message
              : 'Unable to reach API Worker. Start it with npm run dev:api.',
        });
      }
    }

    void check();
    return () => controller.abort();
  }, [refreshTick]);

  return (
    <main className="bg-ink text-text-primary flex min-h-screen items-center justify-center px-6 py-12">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="bg-surface border-border-subtle w-full max-w-xl rounded-xl border p-8"
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="bg-elevated border-border-subtle text-accent-teal flex h-10 w-10 items-center justify-center rounded-lg border">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">{clientEnv.appName}</h1>
            <p className="text-text-muted text-sm">Phase 1 — Project Foundation Ready</p>
          </div>
        </div>

        <p className="text-text-muted mb-6 text-sm leading-relaxed">{BRAND.tagline}</p>

        <div className="bg-ink border-border-subtle rounded-lg border p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-text-muted text-xs font-medium tracking-wider uppercase">
              API Health Check (GET /api/v1/health)
            </span>
            <button
              type="button"
              onClick={() => setRefreshTick((t) => t + 1)}
              className="text-accent-periwinkle inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium hover:underline"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Recheck
            </button>
          </div>

          {health.status === 'loading' && (
            <p className="text-text-muted text-sm">Checking Cloudflare Workers Hono API…</p>
          )}

          {health.status === 'healthy' && (
            <div className="space-y-2 text-sm">
              <div className="text-accent-teal flex items-center gap-2 font-medium">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Connected — {health.data.service} ({health.data.status})
              </div>
              <dl className="text-text-muted tabular-nums grid grid-cols-2 gap-y-1 text-xs">
                <dt>Environment</dt>
                <dd className="text-text-primary">{health.data.environment}</dd>
                <dt>Version</dt>
                <dd className="text-text-primary">{health.data.version}</dd>
                <dt>Timezone</dt>
                <dd className="text-text-primary">{health.data.timezone}</dd>
                <dt>Timestamp (IST)</dt>
                <dd className="text-text-primary">{health.data.timestampIst}</dd>
              </dl>
            </div>
          )}

          {health.status === 'offline' && (
            <div className="space-y-1 text-sm">
              <div className="text-warning-amber flex items-center gap-2 font-medium">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                API offline
              </div>
              <p className="text-text-muted text-xs">{health.message}</p>
            </div>
          )}
        </div>

        <p className="text-text-muted border-border-subtle mt-6 border-t pt-4 text-xs leading-relaxed">
          {BRAND.educationalDisclaimer}
        </p>
      </motion.section>
    </main>
  );
}
