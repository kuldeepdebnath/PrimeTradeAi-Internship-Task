import type { JwtUser } from "../modules/auth/auth.validation";

import type { PrismaClient } from "../../generated/prisma/index";

declare global {
  namespace Express {
    interface Request {
      user?: JwtUser;
    }
  }

  var prisma: PrismaClient | undefined;
}

export {};
