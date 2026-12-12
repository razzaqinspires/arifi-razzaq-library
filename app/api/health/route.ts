import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await query('SELECT 1');
    return NextResponse.json(
      { status: 'ok', service: 'arifi-razzaq-library', version: '0.24.0', database: 'connected', commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) || null, environment: process.env.VERCEL_ENV || process.env.NODE_ENV || 'unknown', timestamp: new Date().toISOString() },
      { status: 200, headers: { 'Cache-Control': 'no-store' } },
    );
  } catch {
    return NextResponse.json(
      { status: 'degraded', service: 'arifi-razzaq-library', version: '0.24.0', database: 'unavailable', commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) || null, environment: process.env.VERCEL_ENV || process.env.NODE_ENV || 'unknown', timestamp: new Date().toISOString() },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
