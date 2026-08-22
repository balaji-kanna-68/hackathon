import prisma from "@/lib/prisma";
import { Users, CalendarCheck, Clock, ShieldAlert, CheckCircle, XCircle } from "lucide-react";

export default async function HRDashboard() {
  // Fetch all employees live from the database
  const employees = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const pendingLeaves = [
    { employee: "Deepak Kumar S", type: "SICK", dates: "Aug 24 - Aug 25", reason: "Fever and cold" },
    { employee: "Sarah Jenkins", type: "PAID", dates: "Sep 10 - Sep 14", reason: "Family vacation" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* HR Welcome Banner */}
      <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-blue-900 rounded-2xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase text-blue-300 mb-3">
            <ShieldAlert className="w-3.5 h-3.5" /> HR Administration Portal
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Company Overview</h1>
          <p className="text-slate-300 mt-2 text-lg">
            Manage employee attendance, review time-off requests, and oversee operations.
          </p>
        </div>
      </div>

      {/* HR Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Employees</p>
            <h3 className="text-3xl font-black text-gray-900 mt-1">{employees.length}</h3>
          </div>
          <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
            <Users className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Present Today</p>
            <h3 className="text-3xl font-black text-gray-900 mt-1">22</h3>
          </div>
          <div className="p-4 bg-green-50 text-green-600 rounded-xl">
            <Clock className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Pending Approvals</p>
            <h3 className="text-3xl font-black text-gray-900 mt-1">2 Requests</h3>
          </div>
          <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
            <CalendarCheck className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Live Employee Directory Roster */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">Registered Employees ({employees.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 text-xs uppercase tracking-wider border-b border-gray-100">
                <th className="p-5 font-bold">Name</th>
                <th className="p-5 font-bold">Email</th>
                <th className="p-5 font-bold">Job Title</th>
                <th className="p-5 font-bold">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-indigo-50/30 transition-colors">
                  <td className="p-5 font-bold text-gray-900">
                    {emp.firstName} {emp.lastName}
                  </td>
                  <td className="p-5 text-gray-600">{emp.email}</td>
                  <td className="p-5 text-gray-600 font-medium">{emp.jobTitle || "N/A"}</td>
                  <td className="p-5">
                    <span className="inline-flex px-2.5 py-1 rounded-md text-xs font-bold bg-blue-100 text-blue-700">
                      {emp.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Leave Approvals Section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">Pending Leave Approvals</h2>
          <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
            Action Required
          </span>
        </div>
        
        <div className="divide-y divide-gray-100">
          {pendingLeaves.map((leave, index) => (
            <div key={index} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50/50 transition-colors">
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{leave.employee}</h3>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-500 font-medium">
                  <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-bold">{leave.type}</span>
                  <span>{leave.dates}</span>
                </div>
                <p className="text-sm text-gray-600 mt-2 italic">"{leave.reason}"</p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none px-4 py-2 bg-green-50 hover:bg-green-100 text-green-700 font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 text-sm border border-green-200">
                  <CheckCircle className="w-4 h-4" /> Approve
                </button>
                <button className="flex-1 sm:flex-none px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 text-sm border border-red-200">
                  <XCircle className="w-4 h-4" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}