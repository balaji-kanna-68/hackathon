import Link from "next/link";
import { LayoutDashboard, Users, CalendarCheck, FileText, LogOut } from "lucide-react";

export default function HRLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* HR Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col z-30">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <span className="text-xl font-black tracking-tight text-indigo-400">DAYFLOW HR</span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          <Link href="/hr" className="flex items-center gap-3 px-3 py-2.5 text-slate-300 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
            <LayoutDashboard className="w-5 h-5 text-indigo-400" />
            <span className="font-medium">Overview</span>
          </Link>
          <Link href="/hr/employees" className="flex items-center gap-3 px-3 py-2.5 text-slate-300 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
            <Users className="w-5 h-5 text-indigo-400" />
            <span className="font-medium">Employees</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <Link href="/login" className="flex items-center gap-3 px-3 py-2.5 text-red-400 rounded-xl hover:bg-red-500/10 transition-colors font-medium">
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-8">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-gray-700">HR Admin</span>
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
              HR
            </div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}