export function requireAuth(context: any) {
  if (!context.user) {
    throw new Error("Unauthorized");
  }
}

export function requireRole(context: any, role: "ADMIN" | "MEMBER") {
  requireAuth(context);

  if (context.user.role !== role) {
    throw new Error("Forbidden");
  }
}