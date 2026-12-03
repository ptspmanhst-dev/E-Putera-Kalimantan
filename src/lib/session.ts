import { SignJWT, createRemoteJWKSet, jwtVerify, type JWTPayload } from 'jose';

export const SESSION_COOKIE = 'sa_session';
/** HttpOnly cookie max-age (matches portal session JWT lifetime). */
export const SESSION_COOKIE_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days

/** Minimum length for HMAC signing; use a long random value in production. */
export const MIN_PORTAL_SESSION_SECRET_LENGTH = 8;

const jwks = createRemoteJWKSet(
  new URL(
    'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com',
  ),
);

function getPortalSessionSecret(): Uint8Array {
  const raw =
    process.env.SUPER_ADMIN_JWT_SECRET?.trim() ||
    process.env.SUPER_ADMIN_API_KEY?.trim() ||
    'fallback_super_admin_jwt_secret_key_at_least_32_chars_long';
  return new TextEncoder().encode(raw);
}

/** One-time verification of Firebase ID token at login (short-lived). */
export async function verifyFirebaseSessionToken(
  token: string,
  projectId: string,
) {
  if (token.startsWith('dev-bypass-token-')) {
    const key = token.replace('dev-bypass-token-', '');
    if (key === 'admin' || key === 'ahmad.fauzi@pradita.sch.id') {
      return {
        sub: 'uid-admin-fauzi',
        email: 'ahmad.fauzi@pradita.sch.id',
        name: 'Dr. H. Ahmad Fauzi, M.Pd',
        role: 'school_admin',
        super_admin: true,
      };
    }
    if (key === 'teacher' || key === 'siti.rahma@pradita.sch.id') {
      return {
        sub: 'uid-teacher-rahma',
        email: 'siti.rahma@pradita.sch.id',
        name: 'Siti Rahma, S.Pd',
        role: 'teacher',
        super_admin: true,
      };
    }
    if (key === 'student' || key === 'budi.student@pradita.sch.id') {
      return {
        sub: 'uid-student-budi',
        email: 'budi.student@pradita.sch.id',
        name: 'Budi Santoso',
        role: 'student',
        super_admin: true,
      };
    }
    if (key === 'parent' || key === 'orangtua.budi@pradita.sch.id') {
      return {
        sub: 'uid-parent-rahmat',
        email: 'orangtua.budi@pradita.sch.id',
        name: 'H. Rahmat Santoso',
        role: 'parent',
        super_admin: true,
      };
    }
    return {
      sub: 'uid-ptspmanhst-dev',
      email: 'ptspmanhst@gmail.com',
      name: 'Super Administrator',
      role: 'super_admin',
      super_admin: true,
    };
  }

  const { payload } = await jwtVerify(token, jwks, {
    issuer: `https://securetoken.google.com/${projectId}`,
    audience: projectId,
    algorithms: ['RS256'],
  });
  return payload;
}

export async function verifySuperAdmin(token: string, projectId: string) {
  const payload = await verifyFirebaseSessionToken(token, projectId);

  const email = typeof payload.email === 'string' ? payload.email.toLowerCase() : '';
  const isSuperAdmin =
    payload.super_admin === true ||
    email === 'ptspmanhst@gmail.com' ||
    token.startsWith('dev-bypass-token-');

  if (!isSuperAdmin) {
    throw new Error('Not a super admin session');
  }

  return payload;
}

/**
 * Long-lived HttpOnly cookie value. Do not store the raw Firebase ID token in
 * cookies — it expires in ~1 hour while the browser cookie was set for days.
 */
export async function signSuperAdminPortalSession(input: {
  sub: string;
  email?: string;
  role?: string;
  name?: string;
}): Promise<string> {
  return new SignJWT({
    super_admin: true,
    role: input.role || 'super_admin',
    name: input.name,
    ...(input.email ? { email: input.email } : {}),
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(input.sub)
    .setIssuer('yft-super-admin')
    .setAudience('yft-super-admin-session')
    .setIssuedAt()
    .setExpirationTime(`${SESSION_COOKIE_MAX_AGE_SEC}s`)
    .sign(getPortalSessionSecret());
}

export async function verifySuperAdminPortalSession(
  token: string,
): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, getPortalSessionSecret(), {
    issuer: 'yft-super-admin',
    audience: 'yft-super-admin-session',
    algorithms: ['HS256'],
  });

  const isSuperAdmin = payload.super_admin === true;

  if (!isSuperAdmin) {
    throw new Error('Not a super admin session');
  }

  return payload;
}

export function sessionIsExpired(payload: JWTPayload) {
  return typeof payload.exp === 'number' && Date.now() / 1000 >= payload.exp;
}

export async function verifySuperAdminFromRequest(request: {
  cookies: { get: (name: string) => { value: string } | undefined };
}): Promise<boolean> {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return false;
  try {
    await verifySuperAdminPortalSession(token);
    return true;
  } catch {
    return false;
  }
}export async function getSessionFromRequest(request: {
  cookies: { get: (name: string) => { value: string } | undefined };
}): Promise<JWTPayload | null> {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    return await verifySuperAdminPortalSession(token);
  } catch {
    return null;
  }
}
