import { z } from 'zod';
import type { ToolDefinition } from './types';
import { pathId } from './types';
import { publicGet, publicPost } from '../public-api';

export const payTools: ToolDefinition[] = [
  {
    name: 'pay.get_by_slug',
    description:
      'Get pay / payment intent details by hosted pay slug. Solana payments straight to the merchant ' +
      'carry solana_pay with the Solana Pay transaction request URL.',
    requiresAuth: false,
    inputSchema: z.object({
      slug: pathId.describe('Pay slug from the payment link URL'),
    }),
    handler: async (args, ctx) => {
      if (ctx.client) {
        return ctx.client.pay.get(String(args.slug));
      }
      return publicGet(ctx.apiBase, `pay/${encodeURIComponent(String(args.slug))}`);
    },
  },
  {
    name: 'pay.cancel_by_slug',
    description:
      'Cancel the payment intent behind a hosted pay page, identified by the slug in its ' +
      'payment link URL. Works without API credentials: anyone holding the slug can call it. ' +
      'To cancel by Payment Intent ID with credentials, use payment_intents.cancel.',
    requiresAuth: false,
    inputSchema: z.object({
      slug: pathId.describe('Pay slug from the payment link URL'),
    }),
    handler: async (args, ctx) => {
      if (ctx.client) {
        return ctx.client.pay.cancel(String(args.slug));
      }
      return publicPost(ctx.apiBase, `pay/${encodeURIComponent(String(args.slug))}/cancel`, {});
    },
  },
];
