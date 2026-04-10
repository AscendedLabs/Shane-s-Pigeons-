/**
 * In-memory birds store for admin API routes.
 * NOTE: This is intentionally in-memory for demo/development purposes.
 * Data does not persist across serverless function restarts or deployments.
 * Replace with a proper database for production use.
 */
import { birds as staticBirds } from '@/lib/data/birds';
import { Bird } from '@/lib/types';

export const birdsStore: Bird[] = [...staticBirds];
