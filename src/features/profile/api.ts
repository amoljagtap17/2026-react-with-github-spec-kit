import { apiClient } from "../../lib/apiClient";
import { profileSchema } from "./schemas";
import type { Profile } from "./schemas";

export async function getProfile(): Promise<Profile> {
  const response = await apiClient.get("/profile");
  return profileSchema.parse(response.data);
}
