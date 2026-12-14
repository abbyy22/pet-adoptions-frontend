const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

async function request(path, options = {}) {
  let response;
  const token = localStorage.getItem("accessToken");
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error(
      "Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.",
    );
  }

  const body = await response.json().catch(() => null);

  if (
    response.status === 401 &&
    token &&
    path !== "/auth/login" &&
    path !== "/auth/register"
  ) {
    localStorage.removeItem("accessToken");
    window.location.hash = "#login";
    throw new Error("Sesi login berakhir. Silakan login kembali.");
  }

  if (!response.ok) {
    const message = Array.isArray(body?.message)
      ? body.message.join(", ")
      : body?.message ?? `Permintaan gagal (${response.status})`;
    throw new Error(message);
  }
  return body;
}

export const register = (data) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const login = (data) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const getCurrentUser = () => request("/auth/me");

export const logout = () => {
  localStorage.removeItem("accessToken");
  window.location.hash = "#login";
};

const buildPetQuery = ({ q, jenis } = {}) => {
  const params = new URLSearchParams();
  if (q?.trim()) params.set("q", q.trim());
  if (jenis?.trim()) params.set("jenis", jenis.trim());
  return params.toString();
};

const petQueryPath = (basePath, filters) => {
  const query = buildPetQuery(filters);
  return `${basePath}${query ? `?${query}` : ""}`;
};

export const getPets = (filters) =>
  request(petQueryPath("/pets/catalog", filters));

export const getManagedPets = (filters) =>
  request(petQueryPath("/pets", filters));

export const getPet = (id) => request(`/pets/catalog/${id}`);

export const createPet = (data) =>
  request("/pets", { method: "POST", body: JSON.stringify(data) });

export const updatePet = (id, data) =>
  request(`/pets/${id}`, { method: "PATCH", body: JSON.stringify(data) });

export const deletePet = (id) =>
  request(`/pets/${id}`, { method: "DELETE" });

export const submitAdoptionApplication = (data) =>
  request("/adoptions", { method: "POST", body: JSON.stringify(data) });
