import { NextRequest, NextResponse } from 'next/server';
import { impersonateUser } from '@/lib/worker';
import { verifySuperAdminFromRequest } from '@/lib/session';

export async function POST(request: NextRequest) {
  const isAuthorized = await verifySuperAdminFromRequest(request);
  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const result = await impersonateUser(body);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Impersonation failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
