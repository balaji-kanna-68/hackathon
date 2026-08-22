import { Users, Mail, Phone, Briefcase, Plus, Search } from "lucide-react";

export default function HREmployeesPage() {
  // Dummy employee list (In the future, this will be fetched from your Prisma database)
  const employees = [
    { id: "EMP-2026", name: "Deepak Kumar S", email: "deepak@dreamforgestudios.com", role: "EMPLOYEE", jobTitle: "Full-Stack Developer", status: "Active", phone: "+91 98765 43210" },
    { id: "EMP-2025", name: "Sarah Jenkins", email: "sarah@dreamforgestudios.com", role: "EMPLOYEE", jobTitle: "UI/UX Designer", status: "Active", phone: "+1 555-0192" },
    { id: "EMP-2024", name: "Alex Rivera", email: "alex@dreamforgestudios.com", role: "HR", jobTitle: "HR Manager", status: "Active", phone: "+1 555-0144" },
    { id: "EMP-2023", name: "Michael Chang", email: "michael@dreamforgestudios.com", role: "EMPLOYEE", jobTitle: "Backend Engineer", status: "On Leave", phone: "+1 555-0188" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Header & Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employee Directory</h1>
          <p className="text-gray-500 mt-1">Manage all personnel records across DreamForge Studios.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 shadow-sm">
          <Plus className="w-5 h-5" />
          Add New Employee
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search by name, email, or role..." 
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none text-sm text-gray-900"
          />
        </div>
      </div>

      {/* Employees Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 text-xs uppercase tracking-wider border-b border-gray-100">
                <th className="p-5 font-bold">Employee</th>
                <th className="p-5 font-bold">Job Title</th>
                <th className="p-5 font-bold">Role</th>
                <th className="p-5 font-bold">Phone</th>
                <th className="p-5 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {employees.map((emp, index) => (
                <tr key={index} className="hover:bg-indigo-50/30 transition-colors">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm">
                        {emp.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{emp.name}</p>
                        <p className="text-xs text-gray-500">{emp.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-5 font-medium text-gray-600">{emp.jobTitle}</td>
                  <td className="p-5">
                    <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-bold ${
                      emp.role === 'HR' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {emp.role}
                    </span>
                  </td>
                  <td className="p-5 text-gray-600 font-medium">{emp.phone}</td>
                  <td className="p-5">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                      emp.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}