const BASE_URL = "http://localhost:8080/api/resumes";

/**
 * Get Authorization headers if user is logged in
 * (Safe: does nothing if token is missing)
 */
function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return token
    ? { Authorization: `Bearer ${token}` }
    : {};
}

/**
 * Fetch all resumes (protected)
 */
export async function fetchResumes() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:8080/api/resumes", {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  });

  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      throw new Error("UNAUTHORIZED");
    }
    throw new Error("FETCH_FAILED");
  }

  return res.json();
}

/**
 * Fetch a single resume by ID (protected)
 */
export async function fetchResumeById(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders()
    }
  });

  if (!res.ok) throw new Error("Failed to fetch resume");
  return res.json();
}

/**
 * Create a new resume (protected)
 */
export async function createResume(payload) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders()
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) throw new Error("Failed to create resume");
  return res.json();
}

/**
 * Update existing resume (protected)
 */
export async function updateResume(id, payload) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders()
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) throw new Error("Failed to update resume");
  return res.json();
}