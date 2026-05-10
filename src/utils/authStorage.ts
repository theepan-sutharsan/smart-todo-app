import type { SessionUser, UserRecord } from "@/types";

const USERS_KEY = "smart_todo_v1_users";
const SESSION_KEY = "smart_todo_v1_session";
const GUESTS_KEY = "smart_todo_v1_guests";

function isUserRecordArray(value: unknown): value is UserRecord[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof (item as UserRecord).id === "string" &&
      typeof (item as UserRecord).name === "string" &&
      typeof (item as UserRecord).email === "string" &&
      typeof (item as UserRecord).passwordHash === "string",
  );
}

function getUsers(): UserRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return isUserRecordArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users: UserRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore
  }
}

type GuestRecord = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

function isGuestRecordArray(value: unknown): value is GuestRecord[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof (item as GuestRecord).id === "string" &&
      typeof (item as GuestRecord).name === "string" &&
      typeof (item as GuestRecord).email === "string" &&
      typeof (item as GuestRecord).createdAt === "string",
  );
}

function getGuests(): GuestRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(GUESTS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return isGuestRecordArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveGuests(guests: GuestRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GUESTS_KEY, JSON.stringify(guests));
  } catch {
    // ignore
  }
}

export async function hashPassword(password: string): Promise<string> {
  const enc = new TextEncoder().encode(password);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function getSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      typeof (parsed as SessionUser).id === "string" &&
      typeof (parsed as SessionUser).name === "string" &&
      typeof (parsed as SessionUser).email === "string"
    ) {
      return parsed as SessionUser;
    }
    return null;
  } catch {
    return null;
  }
}

export function setSession(user: SessionUser | null): void {
  if (typeof window === "undefined") return;
  try {
    if (user === null) {
      window.localStorage.removeItem(SESSION_KEY);
    } else {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    }
    window.dispatchEvent(new Event("smart_todo_session_updated"));
  } catch {
    // ignore
  }
}

export type AuthResult =
  | { ok: true; user: SessionUser }
  | { ok: false; error: string };

export type GuestLoginResult = { ok: true; user: SessionUser };

export function loginAsGuest(name = "Guest"): GuestLoginResult {
  const trimmedName = name.trim() || "Guest";
  const guestId = `guest_${crypto.randomUUID()}`;
  const email = `${guestId}@smart-todo.local`;
  const createdAt = new Date().toISOString();

  const record: GuestRecord = { id: guestId, name: trimmedName, email, createdAt };
  const guests = getGuests();
  saveGuests([record, ...guests]);

  const session: SessionUser = { id: guestId, name: record.name, email: record.email };
  setSession(session);
  return { ok: true, user: session };
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
): Promise<AuthResult> {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim().toLowerCase();
  if (!trimmedName) return { ok: false, error: "Name is required." };
  if (!trimmedEmail || !trimmedEmail.includes("@")) {
    return { ok: false, error: "Valid email is required." };
  }
  if (password.length < 4) {
    return { ok: false, error: "Password must be at least 4 characters." };
  }

  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === trimmedEmail)) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const passwordHash = await hashPassword(password);
  const user: UserRecord = {
    id: crypto.randomUUID(),
    name: trimmedName,
    email: trimmedEmail,
    passwordHash,
  };
  saveUsers([...users, user]);

  const session: SessionUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };
  setSession(session);
  return { ok: true, user: session };
}

export async function loginUser(
  email: string,
  password: string,
): Promise<AuthResult> {
  const trimmedEmail = email.trim().toLowerCase();
  if (!trimmedEmail || !password) {
    return { ok: false, error: "Email and password are required." };
  }

  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === trimmedEmail);
  if (!user) {
    return { ok: false, error: "Invalid email or password." };
  }

  const hash = await hashPassword(password);
  if (hash !== user.passwordHash) {
    return { ok: false, error: "Invalid email or password." };
  }

  const session: SessionUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };
  setSession(session);
  return { ok: true, user: session };
}

export function logoutUser(): void {
  setSession(null);
}
