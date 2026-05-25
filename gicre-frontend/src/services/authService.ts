export const authService = {
  async login({ email, password }: { email: string; password: string }) {
    const res = await fetch("http://localhost:8000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      throw new Error("Login failed");
    }

    const data = await res.json();

    if (!data?.token) {
      throw new Error("Token missing from backend response");
    }

    document.cookie = `token=${data.token}; path=/; max-age=604800; SameSite=Lax`;

    return data;
  },

  async me() {
    const token = this.getToken();

    if (!token) {
      throw new Error("No token found");
    }

    const res = await fetch("http://localhost:8000/api/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Unauthorized");
    }

    return await res.json();
  },
  async register({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }) {
    const res = await fetch("http://localhost:8000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    if (!res.ok) {
      throw new Error("Register failed");
    }

    const data = await res.json();

    document.cookie = `token=${data.token}; path=/; max-age=604800; SameSite=Lax`;

    return data;
  },

  logout() {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
  },

  getToken(): string | null {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="));

    return cookie ? cookie.split("=")[1] : null;
  },
};
