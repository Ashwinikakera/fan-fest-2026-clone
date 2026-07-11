const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function postJson<T>(path: string, data: T) {
  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }
  return payload;
}

export function submitRegistration(data: unknown) {
  return postJson("/registrations", data);
}

export function submitContact(data: unknown) {
  return postJson("/contact", data);
}
