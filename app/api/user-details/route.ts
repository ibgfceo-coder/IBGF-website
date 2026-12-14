import { NextResponse } from 'next/server';
import { ERROR_CODES, HTTP_STATUS } from '@/server/config/constants';
import { sendError } from '@/server/utils/response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Fails closed without accessing the database until an authenticated
 * admin authorization mechanism is implemented in a future scope.
 */
export async function GET() {
  return sendError(
    'Authentication is required for this endpoint.',
    ERROR_CODES.UNAUTHORIZED,
    HTTP_STATUS.UNAUTHORIZED,
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: HTTP_STATUS.NO_CONTENT });
}
