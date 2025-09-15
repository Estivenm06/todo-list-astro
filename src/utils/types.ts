export interface Task {
  id: number;
  task: string;
  created_at: Date;
}

export interface Data {
  todos: Task[];
  error: Error | null;
}

export interface Alert {
  text: string;
  type: "success" | "error" | "";
}