import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import BoardView from "./components/BoardView";

export default function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-50 text-gray-900">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <div className="flex-1 overflow-auto p-6">
          <BoardView />
        </div>
      </div>
    </div>
  );
}
