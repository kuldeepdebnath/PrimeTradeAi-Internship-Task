import { CacheFactory } from "../cache/cache.factory";
import { cacheUserAuthz, UserAuthzCache } from "../../utils";

async function getUserAuthz(userId: string): Promise<UserAuthzCache> {
  const cache = CacheFactory.getInstance();
  const cached = await cache.get<UserAuthzCache>(`user:${userId}:authz`);

  if (cached) {
    return cached;
  }

  return await cacheUserAuthz(userId);
}

//--- Role Checks ----

/**
 * This method checks if the user has a specific role.
 */
export async function hasRole(
  userId: string,
  roleName: string
): Promise<boolean> {
  const { roles } = await getUserAuthz(userId);
  return roles.includes(roleName);
}

/**
 * This method checks if the user has at least one of the specified roles.
 */
export async function hasAnyRole(
  userId: string,
  roleNames: string[]
): Promise<boolean> {
  const { roles } = await getUserAuthz(userId);
  return roleNames.some((role) => roles.includes(role));
}

/**
 * This method checks if the user has all of the specified roles.
 */
export async function hasAllRoles(
  userId: string,
  roleNames: string[]
): Promise<boolean> {
  const { roles } = await getUserAuthz(userId);
  return roleNames.every((role) => roles.includes(role));
}

// --- Permission checks ---

/**
 * This method checks if the user has a specific permission.
 */
export async function hasPermission(
  userId: string,
  permissionCode: string
): Promise<boolean> {
  const { permissionsDetails } = await getUserAuthz(userId);
  return permissionsDetails.some((perm) => perm.code === permissionCode);
}

/**
 * This method checks if the user has at least one of the specified permissions.
 */
export async function hasAnyPermission(
  userId: string,
  permissionCodes: string[]
): Promise<boolean> {
  const { permissionsDetails } = await getUserAuthz(userId);
  return permissionCodes.some((p) =>
    permissionsDetails.some((perm) => perm.code === p)
  );
}

/**
 * This method checks if the user has all of the specified permissions.
 */
export async function hasAllPermissions(
  userId: string,
  permissionCodes: string[]
): Promise<boolean> {
  const { permissionsDetails } = await getUserAuthz(userId);
  return permissionCodes.every((p) =>
    permissionsDetails.some((perm) => perm.code === p)
  );
}
