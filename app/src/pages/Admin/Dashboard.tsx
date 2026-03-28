import { useState } from "react";
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Users
} from "lucide-react";

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "blog", label: "Blog Posts", icon: FileText },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "analytics", label: "Analytics", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? "w-64" : "w-20"} bg-dark-light border-r border-dark-lighter transition-all duration-300 flex flex-col`}
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && <span className="text-white font-bold text-xl">Admin Panel</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-[#ccc] hover:text-white">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === item.id 
                    ? "bg-coral text-white shadow-glow" 
                    : "text-[#ccc] hover:bg-dark-lighter hover:text-white"
                }`}
              >
                <Icon size={20} />
                {isSidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-dark-lighter">
          <button className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all duration-300">
            <LogOut size={20} />
            {isSidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-dark-light border border-dark-lighter rounded-lg text-green-400 text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Database Online
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="bg-dark-light border border-dark-lighter rounded-2xl p-8 min-h-[500px]">
          {activeTab === "dashboard" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Total Projects", value: "12", icon: Briefcase, color: "text-blue-400" },
                { label: "Blog Posts", value: "24", icon: FileText, color: "text-purple-400" },
                { label: "Unread Messages", value: "5", icon: MessageSquare, color: "text-coral" },
                { label: "Live Visitors", value: "8", icon: Users, color: "text-green-400" },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-dark/50 border border-dark-lighter rounded-xl p-6 hover:border-coral/30 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 bg-dark-light rounded-lg ${stat.color}`}>
                        <Icon size={24} />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-[#ccc]/50">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab !== "dashboard" && (
            <div className="flex flex-col items-center justify-center py-20 text-[#ccc]/40">
              <div className="w-20 h-20 bg-dark-lighter rounded-full flex items-center justify-center mb-6">
                <Settings size={40} />
              </div>
              <p className="text-xl">Content for {activeTab} is being updated from the database.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
