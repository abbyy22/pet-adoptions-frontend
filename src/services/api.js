const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error(
      "Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.",
    );
  }

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message = Array.isArray(body?.message)
      ? body.message.join(", ")
      : body?.message ?? `Permintaan gagal (${response.status})`;
    throw new Error(message);
  }
  return body;
}

export const getPets = ({ q, jenis } = {}) => {
  const params = new URLSearchParams();
  if (q?.trim()) params.set("q", q.trim());
  if (jenis?.trim()) params.set("jenis", jenis.trim());
  const query = params.toString();
  return request(`/pets${query ? `?${query}` : ""}`);
};

export const getPet = (id) => request(`/pets/${id}`);

export const createPet = (data) =>
  request("/pets", { method: "POST", body: JSON.stringify(data) });

export const updatePet = (id, data) =>
  request(`/pets/${id}`, { method: "PATCH", body: JSON.stringify(data) });

export const deletePet = (id) =>
  request(`/pets/${id}`, { method: "DELETE" });

export const submitAdoptionApplication = (data) =>
  request("/adoptions", { method: "POST", body: JSON.stringify(data) });
