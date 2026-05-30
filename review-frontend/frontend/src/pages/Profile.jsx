import Navbar from "../components/Navbar";
import SideBar from "../components/SideBar";
import { useAuthStore } from "../store/authStore";
import { User, Mail, Shield, Award, Calendar, Edit3, MapPin, Briefcase } from "lucide-react";

export default function Profile() {
  const { user } = useAuthStore();
  
  return (
    <div className="flex h-screen bg-[#050b14] text-white overflow-hidden selection:bg-blue-500/30">
      <div className="sticky top-0 h-screen flex-shrink-0 z-20">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex-shrink-0 z-10 border-b border-white/5 bg-[#050b14]/80 backdrop-blur-md">
          <Navbar />
        </div>

        <main className="flex-1 overflow-y-auto px-6 py-8 relative z-10 custom-scrollbar">
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            {/* Header / Banner */}
            <div className="glass-panel rounded-3xl overflow-hidden relative border-0 ring-1 ring-white/10">
              <div className="h-48 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] to-transparent opacity-80" />
              </div>
              
              <div className="px-8 pb-8 relative">
                <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end -mt-16 sm:-mt-20 mb-6">
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-[#050b14] flex items-center justify-center text-5xl font-bold shadow-2xl relative group overflow-hidden">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Edit3 className="text-white" size={24} />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1">{user?.name || 'User Name'}</h1>
                        <p className="text-blue-400 font-medium flex items-center gap-2">
                          <Briefcase size={16} /> Software Engineer
                        </p>
                      </div>
                      <button className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl transition-all font-medium flex items-center justify-center gap-2 w-full sm:w-auto">
                        <Edit3 size={16} /> Edit Profile
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3 text-gray-400">
                    <div className="p-2.5 rounded-xl bg-white/5 text-gray-300">
                      <Mail size={18} />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-0.5">Email</div>
                      <div className="text-sm font-medium text-gray-200">{user?.email || 'email@example.com'}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 text-gray-400">
                    <div className="p-2.5 rounded-xl bg-white/5 text-gray-300">
                      <Shield size={18} />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-0.5">Role</div>
                      <div className="text-sm font-medium text-gray-200 capitalize">{user?.role?.toLowerCase() || 'User'}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-400">
                    <div className="p-2.5 rounded-xl bg-white/5 text-gray-300">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-0.5">Location</div>
                      <div className="text-sm font-medium text-gray-200">Earth</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Account Details */}
              <div className="glass-panel rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <User className="text-blue-400" size={24} />
                  <h2 className="text-xl font-bold text-white">Account Details</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="group">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5 ml-1">Full Name</label>
                    <div className="px-4 py-3 rounded-xl bg-black/20 border border-white/5 group-hover:border-white/10 transition-colors text-gray-300 font-medium">
                      {user?.name || 'Not provided'}
                    </div>
                  </div>
                  
                  <div className="group">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5 ml-1">Email Address</label>
                    <div className="px-4 py-3 rounded-xl bg-black/20 border border-white/5 group-hover:border-white/10 transition-colors text-gray-300 font-medium">
                      {user?.email || 'Not provided'}
                    </div>
                  </div>
                  
                  <div className="group">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5 ml-1">Member Since</label>
                    <div className="px-4 py-3 rounded-xl bg-black/20 border border-white/5 group-hover:border-white/10 transition-colors text-gray-300 font-medium flex items-center gap-2">
                      <Calendar size={16} className="text-gray-500" />
                      {new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Achievements Overview */}
              <div className="glass-panel rounded-3xl p-8 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="text-purple-400" size={24} />
                  <h2 className="text-xl font-bold text-white">Current Status</h2>
                </div>
                
                <div className="flex flex-col items-center justify-center h-[calc(100%-3rem)] py-8 text-center border-2 border-dashed border-white/10 rounded-2xl">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                    <Award size={32} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Beginner Explorer</h3>
                  <p className="text-sm text-gray-400 max-w-[200px]">Keep solving problems to unlock new ranks and badges!</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
