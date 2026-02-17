import { Permission } from "../../generated/prisma";
import { CacheFactory } from "../modules/cache/cache.factory";
import { userWithRoleAndPermission } from "../modules/roles/role.repository";

export interface UserAuthzCache {
  roles: string[];
  permissionsDetails: Permission[];
}

export async function cacheUserAuthz(userId: string, ttlSeconds = 900): Promise<UserAuthzCache> {
  const userWithRoles = await userWithRoleAndPermission(userId);

  const roles = userWithRoles?.roles.map((ur) => ur.role.name) ?? [];
  const permissionsDetails = [
    ...new Map(
      userWithRoles?.roles.flatMap((ur) =>
        ur.role.permissions.map((rp) => [rp.permission.id, rp.permission])
      ) ?? []
    ).values(),
  ];

  const cache = CacheFactory.getInstance();
  await cache.set(
    `user:${userId}:authz`,
    { roles, permissionsDetails },
    ttlSeconds
  );

  return { roles, permissionsDetails };
}
