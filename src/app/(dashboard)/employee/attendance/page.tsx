"use client";

import { useState } from "react";
import { Clock, CheckCircle2 } from "lucide-react";

export default function AttendancePage() {
  // State to track if the user is checked in
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  const attendanceHistory = [
    { date: "Aug 22, 2026", checkIn: "09:00 AM", checkOut: "06:00 PM", status: "PRESENT" },
    { date: "Aug 21, 2026", checkIn: "09:15 AM", checkOut: "06:30 PM", status: "PRESENT" },
    { date: "Aug 20, 2026", checkIn: "08:50 AM", checkOut: "01:00 PM", status: "HALF_DAY" },
    { date: "Aug 19, 2026", checkIn: "--", checkOut: "--", status: "ON_LEAVE" },
    { date: "Aug 18, 2026", checkIn: "--", checkOut: "--", status: "ABSENT" },
  ];

  // Function to handle the button click
  const handleCheckInOut = () => {
    setIsCheckedIn(!isCheckedIn);
    // Later, this is where we will add the Prisma database call to save the time!
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header & Action */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Attendance Tracker</h1>
          <p className="text-gray-500 mt-1">Manage your daily hours for DreamForge Studios.</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCheckInOut}
            className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 shadow-sm ${
              isCheckedIn 
                ? "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200" 
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {isCheckedIn ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                Check Out
              </>
            ) : (
              <>
                <Clock className="w-5 h-5" />
                Check In Now
              </>
            )}
          </button>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50/50">
          <h2 className="text-lg font-semibold text-gray-900">Recent History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-gray-500 text-sm border-b border-gray-200">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Check In</th>
                <th className="p-4 font-medium">Check Out</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm">
              {attendanceHistory.map((record, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium text-gray-900">{record.date}</td>
                  <td className="p-4 text-gray-600">{record.checkIn}</td>
                  <td className="p-4 text-gray-600">{record.checkOut}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${
                      record.status === 'PRESENT' ? 'bg-green-100 text-green-700 border border-green-200' :
                      record.status === 'HALF_DAY' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                      record.status === 'ON_LEAVE' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                      'bg-red-100 text-red-700 border border-red-200'
                    }`}>
                      {record.status.replace('_', ' ')}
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