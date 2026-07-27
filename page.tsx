import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { ExecutiveRoom } from "@/components/executive-room";

export default function HomePage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar />
        <ExecutiveRoom />
      </div>
    </div>
  );
}
