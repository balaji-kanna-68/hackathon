import { Mail, Phone, MapPin, Briefcase, Hash, ShieldCheck } from "lucide-react";

export default function ProfilePage() {
  const userProfile = {
    firstName: "Deepak Kumar",
    lastName: "S",
    email: "deepak@dreamforgestudios.com",
    role: "EMPLOYEE",
    phone: "+91 98765 43210",
    address: "Chennai, Tamil Nadu, India",
    jobTitle: "Full-Stack Developer",
    employeeId: "EMP-2026"
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-500 mt-1">Manage your personal information and settings.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        
        {/* Gradient Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 h-32 relative">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>
        
        {/* Profile Info Section */}
        <div className="px-8 pb-8">
          
          {/* Avatar & Role Badge (Flex container fixes the alignment!) */}
          <div className="flex justify-between items-end -mt-12 mb-4 relative z-10">
            <div className="w-24 h-24 rounded-full border-4 border-white bg-slate-800 text-white flex items-center justify-center text-3xl font-bold shadow-lg">
              DK
            </div>
            <div className="mb-2">
              <span className="bg-blue-50 text-blue-700 border border-blue-100 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase shadow-sm flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                {userProfile.role}
              </span>
            </div>
          </div>
          
          {/* Name & Title */}
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {userProfile.firstName} {userProfile.lastName}
            </h2>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-gray-600 font-medium">
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-blue-600" /> {userProfile.jobTitle}
              </span>
              <span className="flex items-center gap-1.5">
                <Hash className="w-4 h-4 text-blue-600" /> {userProfile.employeeId}
              </span>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="px-8 py-8 border-t border-gray-100 bg-gray-50/50 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-2">
              <Mail className="w-4 h-4" /> Email Address
            </label>
            <div className="p-3.5 bg-white rounded-xl border border-gray-200 text-gray-900 font-medium shadow-sm">
              {userProfile.email}
            </div>
          </div>
          
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-2">
              <Phone className="w-4 h-4" /> Phone Number
            </label>
            <div className="p-3.5 bg-white rounded-xl border border-gray-200 text-gray-900 font-medium shadow-sm">
              {userProfile.phone}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4" /> Home Address
            </label>
            <div className="p-3.5 bg-white rounded-xl border border-gray-200 text-gray-900 font-medium shadow-sm">
              {userProfile.address}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}