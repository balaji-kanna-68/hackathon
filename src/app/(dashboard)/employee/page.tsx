import { Clock, CalendarCheck, FileText, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function EmployeeDashboard() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* Upgraded Welcome Banner */}
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 rounded-2xl p-8 sm:p-10 text-white shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        {/* Decorative background element */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2 text-blue-200">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-semibold tracking-wider uppercase">DreamForge HRMS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Welcome back, Deepak!</h1>
          <p className="text-blue-100 mt-2 text-lg max-w-lg">
            Ready to build something great? Here is your snapshot for today.
          </p>
        </div>

        <div className="relative z-10 bg-black/20 backdrop-blur-md border border-white/10 p-4 rounded-xl text-center min-w-[140px]">
          <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Today</p>
          <p className="text-xl font-bold">Aug 22, 2026</p>
        </div>
      </div>

      {/* Upgraded Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Attendance Card */}
        <Link href="/employee/attendance" className="block group">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden h-full flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider group-hover:text-blue-600 transition-colors">Today's Status</p>
                <h3 className="text-2xl font-black text-gray-900 mt-1">Checked In</h3>
              </div>
              <div className="p-3 bg-green-50 text-green-600 rounded-xl group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center justify-between mt-auto">
              <p className="text-sm font-medium text-gray-500">In at 09:02 AM</p>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 transition-colors" />
            </div>
          </div>
        </Link>

        {/* Leave Card */}
        <Link href="/employee/leaves" className="block group">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden h-full flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-1 bg-amber-400"></div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider group-hover:text-blue-600 transition-colors">Pending Leaves</p>
                <h3 className="text-2xl font-black text-gray-900 mt-1">1 Request</h3>
              </div>
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl group-hover:scale-110 transition-transform">
                <CalendarCheck className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center justify-between mt-auto">
              <p className="text-sm font-medium text-gray-500">Sick Leave • Aug 24 - 25</p>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 transition-colors" />
            </div>
          </div>
        </Link>

        {/* Payday Card */}
        <Link href="/employee/payroll" className="block group">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden h-full flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider group-hover:text-blue-600 transition-colors">Next Payday</p>
                <h3 className="text-2xl font-black text-gray-900 mt-1">Aug 31</h3>
              </div>
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center justify-between mt-auto">
              <p className="text-sm font-medium text-gray-500">9 days remaining</p>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 transition-colors" />
            </div>
          </div>
        </Link>

      </div>
    </div>
  );
}