const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
export async function getUserAchievements({ UserID }: { UserID: number }) {
  const res = await fetch(`${API_BASE_URL}/users/${UserID}/achievements`);
  if (!res.ok) throw new Error("Failed to fetch achievements");
  const json: ApiResponse = await res.json();
  return json;
}
