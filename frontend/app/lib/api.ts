export const API_URL = process.env.API_URL ?? "http://localhost:8000";

export type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type UsersResponse =
  | { success: true; data: User[]; pagination: Pagination }
  | { success: false; message: string; errors?: string[] };

export type UserResponse =
  | { success: true; data: User }
  | { success: false; message: string; errors?: string[] };

export type UserQuery = {
  page?: string;
  limit?: string;
  name?: string;
  email?: string;
};

export async function getUsers(query: UserQuery): Promise<UsersResponse> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value) params.set(key, value);
  }
  const res = await fetch(`${API_URL}/api/users?${params}`, { cache: "no-store" });
  return res.json();
}

export async function getUser(id: string): Promise<{ status: number; body: UserResponse }> {
  const res = await fetch(`${API_URL}/api/users/${encodeURIComponent(id)}`, { cache: "no-store" });
  return { status: res.status, body: await res.json() };
}
