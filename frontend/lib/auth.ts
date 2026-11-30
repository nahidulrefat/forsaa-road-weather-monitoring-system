import { SignJWT, jwtVerify } from "jose";
import { User, UserRole } from "@/types";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error("Set JWT_SECRET (at least 32 characters)");
  return new TextEncoder().encode(secret);
}

// Local demonstration accounts; not production authentication.
export const USERS: (User & { password: string })[] = [
  { id: "1", name: "Demo Admin", email: "admin@example.invalid", role: "admin", password: process.env.DEMO_ADMIN_PASSWORD || "" },
  { id: "2", name: "Demo Operator", email: "operator@example.invalid", role: "operator", password: process.env.DEMO_OPERATOR_PASSWORD || "" },
  { id: "3", name: "Demo Viewer", email: "viewer@example.invalid", role: "viewer", password: process.env.DEMO_VIEWER_PASSWORD || "" },
].filter(u => u.password) as (User & { password: string })[];

export async function signToken(user: User): Promise<string> {
  return new SignJWT({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("8h")
    .sign(getSecret());
}

export async function verifyToken(token: string): Promise<User | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return {
      id: payload.id as string,
      name: payload.name as string,
      email: payload.email as string,
      role: payload.role as UserRole,
    };
  } catch {
    return null;
  }
}

export function canExportCSV(role: UserRole): boolean {
  return role === "admin" || role === "operator";
}

export function canViewSystemStats(role: UserRole): boolean {
  return role === "admin";
}

export function canTakeAction(role: UserRole): boolean {
  return role === "admin" || role === "operator";
}
