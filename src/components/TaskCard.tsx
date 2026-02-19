import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import type { Task } from "@/features/board/types";

export default function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
  };

  const priorityColor =
    task.priority === "High"
      ? "bg-red-100 text-red-600"
      : task.priority === "Medium"
      ? "bg-yellow-100 text-yellow-600"
      : "bg-green-100 text-green-600";

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white rounded-xl p-4 shadow-sm border hover:shadow-md transition-all duration-200 cursor-grab active:cursor-grabbing"
    >
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold">{task.title}</h4>

        <span
          className={`text-xs px-2 py-1 rounded-full ${priorityColor}`}
        >
          {task.priority}
        </span>
      </div>

      <p className="text-sm text-gray-500 mb-3">
        {task.description}
      </p>

      <div className="text-xs text-gray-400 flex justify-between">
        <span>{task.assignedTo}</span>
        <span>{task.deadline}</span>
      </div>
    </div>
  );
}
