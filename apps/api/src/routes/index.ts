import { Hono } from 'hono';
import type { AppEnv } from '../env.js';
import { healthRouter } from './health.js';

export const v1Router = new Hono<AppEnv>();

v1Router.route('/health', healthRouter);

// Future phase routes (NOT implemented in Phase 1):
// Phase 4:  /ipos, /ipos/:slug
// Phase 5:  /admin/*
// Phase 10: /profile, /watchlist, /notification-preferences
// Phase 11: /push/*
// Phase 12: /performance
