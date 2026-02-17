import { config } from "./env";

const isProd = config.NODE_ENV === "production";
export const baseCookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" as const : "lax" as const,
    maxAge: 72 * 60 * 60 * 1000,
    ...(isProd && {
        domain: config.COOKIE_DOMAIN,
    }),
};
type CookieOptionOverrides = {
    isRemember?: boolean;
    sameSite?: "lax" | "none" | "strict";
    secure?: boolean;
};

export function generateCookieOptions(overrides: CookieOptionOverrides = {}) {
    const { isRemember = false, sameSite, secure } = overrides;

    return {
        ...baseCookieOptions,
        maxAge: isRemember ? 30 * 24 * 60 * 60 * 1000 : baseCookieOptions.maxAge,
        sameSite: sameSite ?? baseCookieOptions.sameSite,
        secure: secure ?? baseCookieOptions.secure,
    };
}
