/**
 * MIRA JEWELLERS — RBAC MODULE INDEX
 * Sprint 6.4 — Barrel Export
 *
 * Single entry point for all RBAC imports.
 * Usage: import { RoleContext, PERMISSIONS, ROLES } from './rbac/index.js';
 */

export { PERMISSIONS, ROLES, ROLE_META, ROLE_PERMISSION_MATRIX, ROUTE_PERMISSIONS } from './rbac-definitions.js';
export { PermissionEngine } from './permission-engine.js';
export { RoleContext, RBAC_EVENTS } from './role-context.js';
export { UIAccessLayer, ACCESS_CLASSES } from './ui-access-layer.js';
