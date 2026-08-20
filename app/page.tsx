import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import ActionsPage from "@/components/ActionsPage";

export default function Home() {
  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "var(--color-bg)" }}
    >
      <Sidebar />

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-hidden">
          <ActionsPage />
        </main>
      </div>
    </div>
  );
}
