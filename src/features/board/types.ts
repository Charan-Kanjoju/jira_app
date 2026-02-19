export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  assignedTo: string;
  priority: "Low" | "Medium" | "High";
  status: string;
}

export interface BoardState {
  states: string[];
  tasks: Task[];
}
