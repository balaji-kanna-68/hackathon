"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, AlertCircle, Loader2, UserCheck, ShieldAlert, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  
  // State to track selected role: null, 'employee', or 'hr'
  const [selectedRole, setSelectedRole] = useState<"employee" | "hr" | null>(null);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Route based on the role they selected
    if (selectedRole === "hr") {
      router.push("/hr");
    } else {
      router.push("/employee");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-600 to-gray-50 z-0"></div>
      
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-10 relative transition-all duration-300">
        
        {/* Header Section */}
        <div className="bg-blue-600 px-8 py-8 text-center relative overflow-hidden">
          <h1 className="text-3xl font-black text-white tracking-tight relative z-10">DAYFLOW</h1>
          <p className="text-blue-100 mt-1 text-sm font-medium relative z-10">DreamForge HRMS Portal</p>
        </div>

        {/* STEP 1: Role Selection Screen */}
        {!selectedRole ? (
          <div className="p-8 space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-900">Select Your Portal</h2>
              <p className="text-sm text-gray-500 mt-1">Choose your account type to proceed with login.</p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2">
              <button
                type="button"
                onClick={() => setSelectedRole("employee")}
                className="p-5 border-2 border-gray-100 hover:border-blue-600 rounded-2xl flex items-center gap-4 transition-all group text-left hover:shadow-md bg-gray-50/50 hover:bg-blue-50/30"
              >
                <div className="p-3.5 bg-blue-100 text-blue-600 rounded-xl group-hover:scale-110 transition-transform">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Employee Portal</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Check-in, track leaves, and view payslips.</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole("hr")}
                className="p-5 border-2 border-gray-100 hover:border-indigo-600 rounded-2xl flex items-center gap-4 transition-all group text-left hover:shadow-md bg-gray-50/50 hover:bg-indigo-50/30"
              >
                <div className="p-3.5 bg-indigo-100 text-indigo-600 rounded-xl group-hover:scale-110 transition-transform">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">HR & Admin Portal</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Approve leaves, manage staff, and view company stats.</p>
                </div>
              </button>
            </div>
          </div>
        ) : (
          /* STEP 2: Login Form Based on Selected Role */
          <form onSubmit={handleLogin} className="p-8 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            
            <div className="flex items-center justify-between mb-2">
              <button 
                type="button" 
                onClick={() => { setSelectedRole(null); setError(""); }}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to role selection
              </button>
              <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full tracking-wider ${
                selectedRole === 'hr' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {selectedRole === 'hr' ? 'HR Portal' : 'Employee Portal'}
              </span>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label className="text-sm font-bold text-gray-700 block mb-2">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-600 outline-none transition-all text-gray-900 font-medium"
                  placeholder={selectedRole === 'hr' ? "hr@dreamforgestudios.com" : "deepak@dreamforgestudios.com"}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700 block mb-2">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-600 outline-none transition-all text-gray-900 font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-70 ${
                selectedRole === 'hr' 
                  ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/25' 
                  : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/25'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}