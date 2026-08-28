// ------------------------------------------------------------------
// Demo-only client-side admin authentication.
//
// This is a static front-end app with no backend, so the "check" below
// simply lives in the bundle. That is fine for a demo/portfolio project,
// but it is NOT secure for production: anyone can read this file in the
// browser dev tools. For a real deployment, replace this with a call to
// a server/API that verifies the password and returns a session token.
// ------------------------------------------------------------------
export const ADMIN_PASSWORD = "Inf0$eC@738";

export function verifyAdminPassword(password) {
  return password === ADMIN_PASSWORD;
}
