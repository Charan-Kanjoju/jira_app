import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/app/store";
import { moveTask } from "@/features/board/boardSlice";
import TaskCard from "./TaskCard";
import { DndContext, closestCorners, } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import { useDroppable } from "@dnd-kit/core";

function Column({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`min-w-[320px] rounded-xl p-4 transition-all duration-200
        ${
          isOver
            ? "bg-blue-50 border-2 border-blue-400"
            : "bg-white shadow-sm border"
        }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg">{id}</h3>
      </div>

      <div className="space-y-3">{children}</div>
    </div>
  );
}

export default function BoardView() {
  const { states, tasks } = useSelector((state: RootState) => state.board);
  const dispatch = useDispatch();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    dispatch(
      moveTask({
        taskId: active.id as string,
        newStatus: over.id as string,
      })
    );
  };

  return (
    <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="flex gap-6 overflow-x-auto pb-6">
        {states.map((state) => (
          <Column key={state} id={state}>
            {tasks
              .filter((task) => task.status === state)
              .map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
          </Column>
        ))}
      </div>
    </DndContext>
  );
}
