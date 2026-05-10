export type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

/** Filter tabs: All, Pending (incomplete), Completed */
export type TaskFilterValue = "all" | "pending" | "completed";

export type UserRecord = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

export type SessionUser = {
  id: string;
  name: string;
  email: string;
};
