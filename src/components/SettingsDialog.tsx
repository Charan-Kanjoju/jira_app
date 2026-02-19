import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/app/store";
import { updateStates } from "@/features/board/boardSlice";
import { Settings } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SettingsDialog() {
  const { states } = useSelector((state: RootState) => state.board);
  const dispatch = useDispatch();
  const [newState, setNewState] = useState("");
  const [open, setOpen] = useState(false);

  const addState = () => {
    if (!newState.trim()) return;
    dispatch(updateStates([...states, newState]));
    setNewState("");
  };

  const removeState = (state: string) => {
    dispatch(updateStates(states.filter((s) => s !== state)));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Settings size={18} />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Manage States</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          {states.map((state) => (
            <div
              key={state}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
            >
              <span className="font-medium">{state}</span>

              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeState(state)}
              >
                Delete
              </Button>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mt-4">
          <Input
            placeholder="New State"
            value={newState}
            onChange={(e) => setNewState(e.target.value)}
          />
          <Button onClick={addState}>Add</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
