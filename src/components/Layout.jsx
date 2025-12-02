import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Database,
    Globe,
    Play,
    AlertTriangle,
    Server,
    Settings,
    Bell,
    ChevronDown,
    Box,
    Moon,
    Sun,
    LogOut,
    User,
    Folder,
    ArrowUpRight
} from 'lucide-react';

const Layout = () => {
    const location = useLocation();
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);

    return (
        <div className="flex h-screen bg-[var(--bg-app)] overflow-hidden font-['Inter']">
            {/* Sidebar */}
            <aside className="w-[280px] bg-white border-r border-transparent shadow-[4px_0_24px_rgba(0,0,0,0.02)] flex flex-col z-20">
                {/* Logo */}
                <div className="h-[80px] flex items-center px-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[var(--primary)] flex items-center justify-center text-white shadow-lg shadow-orange-500/30">
                            <Box size={24} strokeWidth={2.5} />
                        </div>
                        <span className="text-[1.75rem] font-bold font-['Outfit'] text-[var(--text-main)] tracking-tight">ScrapeLook</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />

                    <div className="pt-4 pb-2 px-4 text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Operations</div>
                    <NavItem to="/scrapers" icon={Database} label="Scrapers" />
                    <NavItem to="/dataflow" icon={Box} label="Dataflow" />
                    <NavItem to="/sources" icon={Globe} label="Sources" />
                    <NavItem to="/jobs" icon={Play} label="Jobs" />

                    <div className="pt-4 pb-2 px-4 text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Monitoring</div>
                    <NavItem to="/incidents" icon={AlertTriangle} label="Incidents" count={3} />
                    <NavItem to="/servers" icon={Server} label="Servers" />

                    <div className="pt-4 pb-2 px-4 text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">System</div>
                    <NavItem to="/settings" icon={Settings} label="Settings" />
                </nav>

                {/* Upgrade Plan (Sidebar Footer) */}
                <div className="p-4 border-t border-[var(--border)]">
                    <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl p-5 text-white shadow-lg shadow-orange-500/20 relative overflow-hidden group">
                        <div className="absolute -top-2 -right-2 p-2 opacity-10 group-hover:opacity-20 transition-opacity transform rotate-12">
                            <Box size={80} />
                        </div>
                        <div className="relative z-10">
                            <h3 className="font-bold text-lg mb-1 font-['Outfit']">Get Premium Now!</h3>
                            <p className="text-orange-100 text-xs mb-4 leading-relaxed opacity-90">Reach our special feature by subscribe our plan.</p>
                            <button className="w-full bg-white text-orange-600 text-xs font-bold py-2.5 rounded-lg shadow-sm hover:bg-orange-50 transition-colors flex items-center justify-center gap-1.5">
                                Upgrade Now <ArrowUpRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-[80px] bg-[var(--bg-app)] flex items-center justify-between px-8">
                    
                    {/* Left: Organization & Project Filter */}
                    <div className="flex items-center gap-3">
                        {/* Organization Selector */}
                        <div className="flex items-center gap-2 bg-white pl-2 pr-3 py-1.5 rounded-xl border border-[var(--border)] shadow-sm cursor-pointer hover:bg-slate-50 transition-colors group">
                            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                                S
                            </div>
                            <span className="text-sm font-bold text-[var(--text-main)]">SL Legal</span>
                            <ChevronDown size={14} className="text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors" />
                        </div>

                        <span className="text-[var(--text-muted)] text-lg font-light">/</span>

                        {/* Project Selector */}
                        <div className="flex items-center gap-2 cursor-pointer hover:bg-white/50 px-2 py-1.5 rounded-lg transition-colors group">
                            <Folder size={18} className="text-indigo-500" />
                            <span className="text-sm font-semibold text-[var(--text-main)]">Legal Websites</span>
                            <ChevronDown size={14} className="text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors" />
                        </div>
                    </div>

                    {/* Right: Actions & User */}
                    <div className="flex items-center gap-4">
                        
                        {/* Theme Toggle */}
                        <button 
                            onClick={() => setIsDark(!isDark)}
                            className="w-10 h-10 rounded-full bg-white border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)] hover:shadow-sm transition-all"
                        >
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        {/* Notifications */}
                        <button className="relative w-10 h-10 rounded-full bg-white border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var,--primary] hover:border-[var(--primary)] hover:shadow-sm transition-all">
                            <Bell size={18} />
                            <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>

                        {/* User Profile Dropdown */}
                        <div className="relative ml-2">
                            <button 
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                className={`flex items-center gap-2 pl-1.5 pr-2 py-1.5 rounded-full bg-white border transition-all ${isUserMenuOpen ? 'border-[var(--primary)] ring-2 ring-[var(--primary)]/10' : 'border-[var(--border)] hover:border-[var(--primary)]'}`}
                            >
                                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                                    G
                                </div>
                                <ChevronDown size={14} className="text-[var(--text-secondary)]" />
                            </button>

                            {/* Dropdown Menu */}
                            {isUserMenuOpen && (
                                <>
                                    <div 
                                        className="fixed inset-0 z-40" 
                                        onClick={() => setIsUserMenuOpen(false)}
                                    ></div>
                                    <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-xl border border-[var(--border)] p-2 z-50 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                                        <div className="px-4 py-3 border-b border-[var(--border)] mb-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                                                    G
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-bold text-[var(--text-main)] truncate">Garangou123</p>
                                                    <p className="text-xs text-[var(--text-secondary)] truncate">garangou@searchlook.mx</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-1 space-y-0.5">
                                            <button className="w-full text-left px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-slate-50 hover:text-[var(--text-main)] rounded-xl flex items-center gap-3 transition-colors">
                                                <User size={16} /> Profile Settings
                                            </button>
                                            <button className="w-full text-left px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-slate-50 hover:text-[var(--text-main)] rounded-xl flex items-center gap-3 transition-colors">
                                                <Settings size={16} /> Preferences
                                            </button>
                                        </div>
                                        <div className="h-px bg-[var(--border)] my-1 mx-2"></div>
                                        <div className="p-1">
                                            <button className="w-full text-left px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl flex items-center gap-3 transition-colors font-medium">
                                                <LogOut size={16} /> Sign Out
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-8 pt-0">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

const NavItem = ({ to, icon: Icon, label, count }) => (
    <NavLink
        to={to}
        className={({ isActive }) => `
      flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative
      ${isActive
                ? 'bg-[var(--primary)] text-white shadow-lg shadow-orange-500/25 font-medium'
                : 'text-[var(--text-secondary)] hover:bg-orange-50 hover:text-[var(--primary)]'
            }
    `}
    >
        <Icon size={20} strokeWidth={2} />
        <span className="flex-1">{label}</span>
        {count && (
            <span className={`
        text-xs font-bold px-2 py-0.5 rounded-full
        ${window.location.pathname.startsWith(to)
                    ? 'bg-white/20 text-white'
                    : 'bg-orange-100 text-[var(--primary)]'
                }
      `}>
                {count}
            </span>
        )}
    </NavLink>
);

export default Layout;
