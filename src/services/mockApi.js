const API_BASE_URL = "http://127.0.0.1:5000/api";
const AUTH_STORAGE_KEY = "campus-sms-auth";

function getStoredSession() {
  const saved = window.localStorage.getItem(AUTH_STORAGE_KEY);
  return saved ? JSON.parse(saved) : null;
}

function getAuthToken() {
  return getStoredSession()?.token ?? "";
}

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = {};

  if (body) {
    headers["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = getAuthToken();
    if (!token) {
      throw new Error("Your session has expired. Please sign in again.");
    }
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
}

export async function loginUser(credentials) {
  return request("/auth/login", {
    method: "POST",
    body: credentials,
  });
}

export async function registerUser(values) {
  return request("/auth/register", {
    method: "POST",
    body: values,
  });
}

export function getCurrentUser() {
  return request("/auth/me", { auth: true });
}

export function getDashboard() {
  return request("/dashboard", { auth: true });
}

export function getStudents() {
  return request("/students", { auth: true });
}

export function createStudent(student) {
  return request("/students", {
    method: "POST",
    body: student,
    auth: true,
  });
}

export function getCourses() {
  return request("/courses", { auth: true });
}

export function createCourse(course) {
  return request("/courses", {
    method: "POST",
    body: course,
    auth: true,
  });
}

export function getAttendance() {
  return request("/attendance", { auth: true });
}

export function updateAttendanceRecord(recordId, values) {
  return request(`/attendance/${recordId}`, {
    method: "PATCH",
    body: values,
    auth: true,
  });
}

export function getGrades() {
  return request("/grades", { auth: true });
}

export function updateGradeRecord(recordId, values) {
  return request(`/grades/${recordId}`, {
    method: "PATCH",
    body: values,
    auth: true,
  });
}
