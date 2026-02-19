import CreateTaskDialog from "./CreateTaskDialog";
import SettingsDialog from "./SettingsDialog";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-8 py-4 border-b bg-white shadow-sm">
      <h1 className="text-2xl font-bold tracking-tight">
        Bounteous
      </h1>
      <div className="flex gap-3">
        <CreateTaskDialog />
        <SettingsDialog />
      </div>
    </div>
  );
}
