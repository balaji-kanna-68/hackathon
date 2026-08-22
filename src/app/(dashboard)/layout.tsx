"use client";

import Link from "next/link";
import { useState } from "react";
import { Home, CalendarClock, Palmtree, Wallet, UserCircle, LogOut } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // State to track if the profile dropdown is open
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col z-30">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <span className="text-xl font-black text-slate-800 tracking-tight">DAYFLOW</span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          <Link href="/employee" className="flex items-center gap-3 px-3 py-2.5 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors">
            <Home className="w-5 h-5" />
            <span className="font-medium">Overview</span>
          </Link>
          <Link href="/employee/attendance" className="flex items-center gap-3 px-3 py-2.5 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors">
            <CalendarClock className="w-5 h-5" />
            <span className="font-medium">Attendance</span>
          </Link>
          <Link href="/employee/leaves" className="flex items-center gap-3 px-3 py-2.5 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors">
            <Palmtree className="w-5 h-5" />    
            <span className="font-medium">Leaves</span>
          </Link>
          <Link href="/employee/payroll" className="flex items-center gap-3 px-3 py-2.5 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors">
            <Wallet className="w-5 h-5" />
            <span className="font-medium">Payroll</span>
          </Link>
          <Link href="/employee/profile" className="flex items-center gap-3 px-3 py-2.5 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors">
            <UserCircle className="w-5 h-5" />
            <span className="font-medium">Profile</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-8 relative z-20">
          
          <div className="relative">
            {/* Interactive Profile Button */}
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center font-bold shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-100 hover:scale-105"
            >
              DK
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <>
                {/* Invisible backdrop to close the menu when clicking outside */}
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsProfileOpen(false)}
                ></div>
                
                {/* The actual dropdown panel */}
                <div className="absolute right-0 top-14 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-20 animate-in fade-in slide-in-from-top-2 duration-200">
                  
                  {/* User Info Section */}
                  <div className="px-5 py-4 border-b border-gray-50">
                    <p className="text-sm font-bold text-gray-900">Deepak Kumar S</p>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">deepak@dreamforgestudios.com</p>
                    <div className="mt-2 inline-flex items-center px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-md uppercase tracking-widest">
                      Full-Stack Dev
                    </div>
                  </div>
                  
                  {/* Links Section */}
                  <div className="p-2 space-y-1">
                    <Link 
                      href="/employee/profile" 
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-xl transition-colors font-medium"
                    >
                      <UserCircle className="w-4 h-4" />
                      View Profile
                    </Link>
                    <Link 
                      href="/login" 
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </Link>
                  </div>

                </div>
              </>
            )}
          </div>
          
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}