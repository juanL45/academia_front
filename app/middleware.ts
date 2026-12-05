import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL ="https://backend.speedfast.express";

// Rutas que requieren sesión activa
const PROTECTED_PREFIXES = [
  "/dashboard",
  "/perfil",
  "/aula-virtual",
  "/mis-cursos",
  "/ordenes",
  "/certificados",
];

// Rutas exclusivas para usuarios NO autenticados
const AUTH_ROUTES = ["/login", "/registro"];

const isProd = process.env.NODE_ENV === "production";

function isJwtExpired(token: string): boolean {
  try {
    const payloadBase64 = token.split(".")[1];
    if (!payloadBase64) return true;

    // Normalizar Base64URL a Base64 estándar para Edge Runtime
    const base64 = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = atob(base64);
    const payload = JSON.parse(jsonPayload) as { exp?: number };

    if (!payload.exp) return false;

    // Margen de seguridad de 15 segundos antes de la expiración real
    const nowInSeconds = Math.floor(Date.now() / 1000);
    return payload.exp <= nowInSeconds + 15;
  } catch {
    return true;
  }
}

async function refreshAccessToken(
  refreshToken: string
): Promise<{ access: string; refresh?: string } | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh: refreshToken }),
      cache: "no-store",
    });

    if (!response.ok) return null;

    const data = (await response.json()) as {
      access?: string;
      refresh?: string;
    };

    if (!data.access) return null;
    return { access: data.access, refresh: data.refresh };
  } catch {
    return null;
  }
}

function clearAuthCookies(response: NextResponse) {
  response.cookies.delete("access_token");
  response.cookies.delete("refresh_token");
}

function redirectToLogin(req: NextRequest): NextResponse {
  const loginUrl = new URL("/login", req.url);
  const fullPath = `${req.nextUrl.pathname}${req.nextUrl.search}`;
  loginUrl.searchParams.set("next", fullPath);

  const response = NextResponse.redirect(loginUrl);
  clearAuthCookies(response);
  return response;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isProtectedRoute = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  const isAuthRoute = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  // Si la ruta es pública (ej. catálogo de cursos, landing), continuar sin validar
  if (!isProtectedRoute && !isAuthRoute) {
    return NextResponse.next();
  }

  const accessToken = req.cookies.get("access_token")?.value;
  const refreshToken = req.cookies.get("refresh_token")?.value;

  let isAuthenticated = false;
  let refreshedTokens: { access: string; refresh?: string } | null = null;

  // 1. Verificar si existe un access_token vigente
  if (accessToken && !isJwtExpired(accessToken)) {
    isAuthenticated = true;
  } else if (refreshToken) {
    // 2. Intentar renovar el access_token contra /api/auth/refresh/
    refreshedTokens = await refreshAccessToken(refreshToken);
    if (refreshedTokens) {
      isAuthenticated = true;
    }
  }

  // 3. Caso: Usuario autenticado intentando entrar a /login o /registro
  if (isAuthRoute && isAuthenticated) {
    const nextParam = req.nextUrl.searchParams.get("next");
    const targetPath =
      nextParam && nextParam.startsWith("/") ? nextParam : "/dashboard";
    const response = NextResponse.redirect(new URL(targetPath, req.url));

    if (refreshedTokens) {
      response.cookies.set("access_token", refreshedTokens.access, {
        httpOnly: true,
        secure: isProd,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 15,
      });
      if (refreshedTokens.refresh) {
        response.cookies.set("refresh_token", refreshedTokens.refresh, {
          httpOnly: true,
          secure: isProd,
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });
      }
    }

    return response;
  }

  // 4. Caso: Usuario NO autenticado intentando entrar a ruta protegida
  if (isProtectedRoute && !isAuthenticated) {
    return redirectToLogin(req);
  }

  // 5. Continuar con la petición y actualizar cookies si hubo refresh
  const response = NextResponse.next();

  if (refreshedTokens) {
    response.cookies.set("access_token", refreshedTokens.access, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 15,
    });

    // Si Django SimpleJWT tiene ROTATE_REFRESH_TOKENS=True, actualiza también el refresh
    if (refreshedTokens.refresh) {
      response.cookies.set("refresh_token", refreshedTokens.refresh, {
        httpOnly: true,
        secure: isProd,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    }
  } else if (!isAuthenticated && (accessToken || refreshToken)) {
    // Limpiar cookies residuales inválidas
    clearAuthCookies(response);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Ejecuta el middleware en todas las rutas excepto:
     * - /api/* (Route Handlers)
     * - /_next/static y /_next/image (archivos internos de Next.js)
     * - favicon.ico y archivos estáticos con extensión
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};