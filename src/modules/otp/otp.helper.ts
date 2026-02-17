export function formatType(type: string) {
  return type
    .toLowerCase()          // "forgot_password"
    .replace(/_/g, " ")     // "forgot password"
    .replace(/\b\w/g, c => c.toUpperCase()); // "Forgot Password"
}