import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const [currentBoard, setCurrentBoard] = useState("Main Board");

  const boards = ["Main Board", "Marketing", "Development"];

  return (
    <div className="w-64 border-r bg-white p-6">
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-6">
        Boards
      </h2>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between"
          >
            {currentBoard}
            <ChevronDown size={16} />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-56">
          {boards.map((board) => (
            <DropdownMenuItem
              key={board}
              onClick={() => setCurrentBoard(board)}
            >
              {board}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
