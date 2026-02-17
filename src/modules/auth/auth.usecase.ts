import { getUserByIdPartialDetails } from "./auth.repository";

export async function getUserWithoutExposeAllDetailsUsingId(userId: string) {
  return await getUserByIdPartialDetails(userId);
}
