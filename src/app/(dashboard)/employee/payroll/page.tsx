import { Download, DollarSign, FileText, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function PayrollPage() {
  const payrollData = {
    baseSalary: 4500.00,
    allowances: 350.00,
    deductions: 200.00,
    netSalary: 4650.00,
    month: "August 2026",
    status: "Processed"
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payroll & Payslips</h1>
          <p className="text-gray-500 mt-1">View your salary breakdown and download payslips.</p>
        </div>
        <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-sm">
          <Download className="w-5 h-5" />
          Download PDF
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50/50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Payslip for {payrollData.month}</h2>
          </div>
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            {payrollData.status}
          </span>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
              <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                <DollarSign className="w-4 h-4" /> Base Salary
              </p>
              <p className="text-2xl font-bold text-gray-900 mt-2">${payrollData.baseSalary.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
              <p className="text-sm font-medium text-green-600 flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4" /> Allowances
              </p>
              <p className="text-2xl font-bold text-green-700 mt-2">+${payrollData.allowances.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg border border-red-100">
              <p className="text-sm font-medium text-red-600 flex items-center gap-2">
                <ArrowDownRight className="w-4 h-4" /> Deductions
              </p>
              <p className="text-2xl font-bold text-red-700 mt-2">-${payrollData.deductions.toFixed(2)}</p>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 flex justify-between items-center">
            <p className="text-lg font-medium text-gray-500">Total Net Salary</p>
            <p className="text-4xl font-extrabold text-blue-600">${payrollData.netSalary.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}