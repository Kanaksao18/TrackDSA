import AdminSidebar from "./AdminSidebar";
import Navbar from "../components/Navbar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex h-screen bg-[#050b14] text-white overflow-hidden selection:bg-purple-500/30">
      <div className="sticky top-0 h-screen flex-shrink-0 z-20">
        <AdminSidebar />
      </div>

      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-[-10%] left-[20%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex-shrink-0 z-10 border-b border-white/5 bg-[#050b14]/80 backdrop-blur-md">
          <Navbar />
        </div>

        <main className="flex-1 overflow-y-auto p-6 md:p-8 relative z-10 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
