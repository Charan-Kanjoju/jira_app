export type Priority = "Low" | "Medium" | "High";

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  assignedTo: string;
  priority: Priority;
  status: string;
}

export interface BoardState {
  states: string[];
  tasks: Task[];
}
