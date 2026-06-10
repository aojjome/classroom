import type { Role } from "@/types";

export type Permission =
  | "classroom:create"
  | "classroom:update"
  | "classroom:delete"
  | "classroom:view"
  | "board:create"
  | "board:update"
  | "board:delete"
  | "board:view"
  | "post:create"
  | "post:update"
  | "post:delete"
  | "post:view"
  | "user:manage";

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  ADMIN: [
    "classroom:create",
    "classroom:update",
    "classroom:delete",
    "classroom:view",
    "board:create",
    "board:update",
    "board:delete",
    "board:view",
    "post:create",
    "post:update",
    "post:delete",
    "post:view",
    "user:manage",
  ],
  TEACHER: [
    "classroom:create",
    "classroom:update",
    "classroom:view",
    "board:create",
    "board:update",
    "board:delete",
    "board:view",
    "post:create",
    "post:update",
    "post:delete",
    "post:view",
  ],
  STUDENT: ["classroom:view", "board:view", "post:create", "post:update", "post:delete", "post:view"],
  PARENT: ["classroom:view", "board:view", "post:view"],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function requirePermission(role: Role, permission: Permission): void {
  if (!hasPermission(role, permission)) {
    throw new Error(`권한이 없습니다: ${permission}`);
  }
}
