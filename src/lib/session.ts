export type Role = "admin" | "member" | "viewer";
export interface Session { userId: string; role: Role; orgId: string }
interface ClerkAuthLike { isAuthenticated: boolean; userId: string | null; orgId?: string | null; orgRole?: string | null; sessionClaims: Record<string, unknown> | null }

/** Our session: signed in, in an organization, with a role there. */
export function sessionFromAuth(data: ClerkAuthLike): Session | null {
  if (!data.isAuthenticated || !data.userId || !data.orgRole || !data.sessionClaims) return null;
  return { userId: data.userId, orgId: data.orgId ?? "", role: (data.orgRole.split(":").pop() ?? "member") as Role };
}
