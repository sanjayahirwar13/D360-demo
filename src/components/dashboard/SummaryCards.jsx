import React from 'react';
import { Database, Play, Server, Globe, CheckCircle, Activity, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Area, AreaChart } from 'recharts';

const SummaryCards = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card
                title="Total Records"
                value="45,231"
                percentage="+12.5%"
                label="vs last month"
                icon={Database}
                graphData={[35, 42, 38, 48, 45, 52, 48, 55, 52, 160, 640]}
                percentageColor="green"
            />
            <Card
                title="Active Scrapers"
                value="28"
                percentage="28/35"
                label="currently running"
                icon={Play}
                graphData={[72, 68, 775, 70, 778, 74, 870, 77, 872, 79, 872]}
                percentageColor="orange"
            />
            <Card
                title="Total Servers"
                value="12"
                percentage="98.5%"
                label="uptime rate"
                icon={Server}
                graphData={[48, 52, 50, 55, 52, 57, 5884, 58, 56, 59, 58]}
                percentageColor="green"
            />
            <Card
                title="Total Sources"
                value="156"
                percentage="+8.3%"
                label="new this week"
                icon={Globe}
                graphData={[62, 66, 64, 68, 67, 710, 69, 73, 72, 704, 75]}
                percentageColor="green"
            />
        </div>
    );
};

// Mini Graph Component using Recharts
const MiniGraph = ({ data }) => {
    const chartData = data.map((value, index) => ({ value }));

    return (
        <ResponsiveContainer width="100%" height={48}>
            <AreaChart data={chartData}>
                <defs>
                    <linearGradient id="miniGraphGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff8c42" stopOpacity={0.5}/>
                        <stop offset="100%" stopColor="#ff8c42" stopOpacity={0.05}/>
                    </linearGradient>
                </defs>
                <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#ff8c42" 
                    strokeWidth={2}
                    fill="url(#miniGraphGradient)"
                    fillOpacity={1}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
};

// Updated Card Component
const Card = ({ title, value, percentage, label, icon: Icon, graphData, percentageColor = 'primary' }) => {
    const colorClasses = {
        green: 'text-emerald-500',
        orange: 'text-[var(--warning)]',
        red: 'text-red-500',
        primary: 'text-[var(--primary)]'
    };

    return (
        <div className="card flex flex-col justify-between h-full hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden">
            {/* Orange gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-transparent to-transparent pointer-events-none"></div>
            
            <div className="flex items-start justify-between mb-4 relative z-10">
                <div>
                    <div className="text-[var(--text-secondary)] text-sm font-medium mb-2 flex items-center gap-2">
                        {title}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--text-muted)]">
                            <circle cx="12" cy="12" r="10"/>
                            <line x1="12" y1="16" x2="12" y2="12"/>
                            <line x1="12" y1="8" x2="12.01" y2="8"/>
                        </svg>
                    </div>
                    <div className="text-3xl font-bold text-[var(--text-main)] font-['Outfit']">{value}</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-[var(--primary-light)] flex items-center justify-center text-[var(--primary)] shadow-sm">
                    <Icon size={22} />
                </div>
            </div>

            <div className="mt-auto relative z-10">
                <MiniGraph data={graphData} />
                <div className="text-sm mt-2 flex items-baseline gap-2">
                    <span className={`font-bold text-lg ${colorClasses[percentageColor]}`}>{percentage}</span>
                    <span className="text-xs text-[var(--text-secondary)]">{label}</span>
                </div>
            </div>
        </div>
    );
};

export default SummaryCards;
