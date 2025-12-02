import React from 'react';
import { useParams } from 'react-router-dom';
import { Play, Pause, Settings, Globe, Database, Server, Clock, AlertTriangle, CheckCircle, ArrowLeft, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ScraperDetail = () => {
    const { id } = useParams();

    // Mock logic to determine state based on ID
    // ID 6 is "My New Scraper" -> Onboarding mode
    const isNew = id === '6';

    if (isNew) {
        return <ScraperOnboarding />;
    }

    return <ScraperHealthy />;
};

const ScraperHealthy = () => {
    // Mock data for document growth timeline (last 30 days)
    const growthData = [
        { date: '2025-11-03', count: 1650 },
        { date: '2025-11-04', count: 1950 },
        { date: '2025-11-05', count: 2050 },
        { date: '2025-11-06', count: 2150 },
        { date: '2025-11-07', count: 2250 },
        { date: '2025-11-08', count: 2350 },
        { date: '2025-11-09', count: 2450 },
        { date: '2025-11-10', count: 2550 },
        { date: '2025-11-11', count: 2650 },
        { date: '2025-11-12', count: 2750 },
        { date: '2025-11-13', count: 2800 },
        { date: '2025-11-14', count: 2850 },
        { date: '2025-11-15', count: 2900 },
        { date: '2025-11-16', count: 2950 },
        { date: '2025-11-17', count: 2800 },
        { date: '2025-11-18', count: 2900 },
        { date: '2025-11-19', count: 2950 },
        { date: '2025-11-20', count: 3000 },
        { date: '2025-11-21', count: 3100 },
        { date: '2025-11-22', count: 3200 },
        { date: '2025-11-23', count: 3250 },
        { date: '2025-11-24', count: 3300 },
        { date: '2025-11-25', count: 3400 },
        { date: '2025-11-26', count: 3500 },
        { date: '2025-11-27', count: 3600 },
        { date: '2025-11-28', count: 3650 },
        { date: '2025-11-29', count: 3700 },
        { date: '2025-11-30', count: 3750 },
        { date: '2025-12-01', count: 3850 },
        { date: '2025-12-02', count: 4000 },
    ];

    // Custom tooltip component
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-800 text-white text-xs py-2 px-3 rounded shadow-lg">
                    <div className="font-bold mb-1">{payload[0].payload.date}</div>
                    <div style={{ color: payload[0].color }}>
                        Records: {payload[0].value.toLocaleString()}
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/scrapers" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-2xl font-bold text-main">Amazon Products</h1>
                            <span className="badge badge-success">Success</span>
                            <span className="text-xs font-medium px-2 py-0.5 rounded bg-green-100 text-green-700">PROD</span>
                        </div>
                        <div className="text-sm text-secondary flex items-center gap-4">
                            <span className="flex items-center gap-1"><Globe size={14} /> amazon.com/products</span>
                            <span className="flex items-center gap-1"><Database size={14} /> db_main.products</span>
                            <span>Owner: Data Eng</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-outline gap-2"><Pause size={16} /> Disable</button>
                    <button className="btn btn-outline gap-2"><Settings size={16} /> Config</button>
                    <button className="btn btn-primary gap-2"><Play size={16} /> Run Now</button>
                </div>
            </div>

            {/* Health Overview */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <MetricCard title="Last Run Records" value="1,247" sub="↑ 3%" />
                <MetricCard title="Success Rate" value="90%" sub="9/10 runs" />
                <MetricCard title="Data Quality" value="96%" sub="All fields" />
                <MetricCard title="Accuracy" value="94%" sub="HTML valid" color="text-warning" />
                <MetricCard title="Avg Duration" value="3m 12s" sub="Baseline 3m" />
                <MetricCard title="Next Run" value="in 55m" sub="Scheduled" />
            </div>

            {/* Issues Panel (Mock) */}
            <div className="card border-l-4 border-l-warning">
                <h3 className="font-bold text-main mb-2 flex items-center gap-2">
                    <AlertTriangle size={18} className="text-warning" /> Current Issues
                </h3>
                <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2 text-secondary">
                        <span className="text-warning">⚠️</span> Accuracy: 78% (threshold: 95% HTML)
                    </div>
                    <div className="flex items-center gap-2 text-secondary">
                        <span className="text-warning">⚠️</span> Duplicates: 12 (26% of records)
                    </div>
                </div>
                <div className="mt-3 p-3 bg-slate-50 rounded text-sm text-secondary">
                    <strong>Likely Root Cause:</strong> Target site returned pagination errors after page 3. CSS selector '.product-card' found 0 matches.
                </div>
            </div>

            {/* Document Growth Timeline Chart */}
            <div className="card flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <TrendingUp className="text-[var(--primary)]" size={20} />
                            <h3 className="font-bold text-[var(--text-main)]">Document Growth Timeline</h3>
                        </div>
                        <p className="text-sm text-[var(--text-secondary)]">Track document count changes over time</p>
                    </div>
                    <div className="text-right">
                        <div className="text-xs text-[var(--text-muted)] uppercase">12/2/2025</div>
                        <div className="text-xs text-[var(--text-secondary)]">Last 30 days</div>
                    </div>
                </div>
                <div className="flex-1 min-h-[300px]">
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={growthData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorDocuments" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ff8c42" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#ff8c42" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis 
                                dataKey="date" 
                                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                axisLine={{ stroke: '#e2e8f0' }}
                                tickFormatter={(value) => {
                                    const date = new Date(value);
                                    return `${date.getMonth() + 1}-${date.getDate()}`;
                                }}
                            />
                            <YAxis 
                                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                axisLine={{ stroke: '#e2e8f0' }}
                                tickFormatter={(value) => {
                                    if (value >= 1000) {
                                        return `${(value / 1000).toFixed(1)}k`;
                                    }
                                    return value;
                                }}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area 
                                type="monotone" 
                                dataKey="count" 
                                stroke="#ff8c42" 
                                fillOpacity={1}
                                fill="url(#colorDocuments)"
                                strokeWidth={2}
                                name="Documents"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Runs */}
            <div className="card">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-main">Recent Runs</h3>
                    <div className="flex gap-1">
                        {[1, 1, 1, 1, 0, 0, 1, 1, 1, 0].map((s, i) => (
                            <div key={i} className={`w-3 h-3 rounded-full ${s ? 'bg-success' : 'bg-danger'}`} title={s ? 'Success' : 'Failed'}></div>
                        ))}
                    </div>
                </div>
                <table className="w-full">
                    <thead className="bg-slate-50 text-xs uppercase text-muted">
                        <tr>
                            <th className="px-4 py-2 text-left">Run ID</th>
                            <th className="px-4 py-2 text-left">Result</th>
                            <th className="px-4 py-2 text-left">Duration</th>
                            <th className="px-4 py-2 text-left">Records</th>
                            <th className="px-4 py-2 text-left">Quality</th>
                            <th className="px-4 py-2 text-left">Time</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-border">
                        <tr>
                            <td className="px-4 py-3 font-mono text-xs">#Run-1234</td>
                            <td className="px-4 py-3"><span className="badge badge-success">Success</span></td>
                            <td className="px-4 py-3">3m 12s</td>
                            <td className="px-4 py-3">1,247</td>
                            <td className="px-4 py-3">96%</td>
                            <td className="px-4 py-3 text-muted">5m ago</td>
                        </tr>
                        <tr>
                            <td className="px-4 py-3 font-mono text-xs">#Run-1233</td>
                            <td className="px-4 py-3"><span className="badge badge-danger">Failed</span></td>
                            <td className="px-4 py-3">1m 05s</td>
                            <td className="px-4 py-3">45</td>
                            <td className="px-4 py-3">78%</td>
                            <td className="px-4 py-3 text-muted">6h ago</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const ScraperOnboarding = () => (
    <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex items-center gap-4">
            <Link to="/scrapers" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                <ArrowLeft size={20} />
            </Link>
            <div>
                <h1 className="text-2xl font-bold text-main">My New Scraper</h1>
                <div className="flex items-center gap-2 mt-1">
                    <span className="badge badge-neutral">Not Configured</span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-blue-100 text-blue-700">TEST</span>
                </div>
            </div>
        </div>

        {/* Steps */}
        <div>
            <h2 className="text-lg font-bold text-main mb-4">Let's get this scraper ready</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StepCard
                    icon={Globe}
                    title="Add Source"
                    desc="Tell us what to scrape."
                    action="Add sources"
                    items={['Source URL(s)', 'Expected pages', 'Domain tags']}
                />
                <StepCard
                    icon={Database}
                    title="Add Destination"
                    desc="Where should data go?"
                    action="Add destination"
                    items={['Database & Collection', 'Cloud Storage']}
                />
                <StepCard
                    icon={Server}
                    title="Connect Server"
                    desc="Where will this run?"
                    action="Select server"
                    items={['Pick existing server', 'Add new server']}
                />
                <StepCard
                    icon={Clock}
                    title="Schedule & Rules"
                    desc="Success criteria?"
                    action="Configure rules"
                    items={['Schedule (cron)', 'Expected records', 'Required fields']}
                />
            </div>
        </div>

        {/* Placeholder Metrics */}
        <div className="opacity-50 pointer-events-none">
            <h3 className="text-sm font-bold text-muted uppercase mb-4">You'll see insights here once things run</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <MetricCard title="Last Run Records" value="—" sub="Run not started" />
                <MetricCard title="Success Rate" value="—" sub="No history" />
                <MetricCard title="Data Quality" value="—" sub="Requires config" />
                <MetricCard title="Accuracy" value="—" sub="Requires validation" />
                <MetricCard title="Avg Duration" value="—" sub="No runs" />
                <MetricCard title="Next Run" value="—" sub="No schedule" />
            </div>
        </div>
    </div>
);

const MetricCard = ({ title, value, sub, color }) => (
    <div className="card p-4">
        <div className="text-xs font-medium text-muted uppercase mb-1">{title}</div>
        <div className={`text-xl font-bold text-main mb-1 ${color}`}>{value}</div>
        <div className="text-xs text-secondary">{sub}</div>
    </div>
);

const StepCard = ({ icon: Icon, title, desc, action, items }) => (
    <div className="card flex flex-col h-full hover:border-primary/50 transition-colors">
        <div className="w-10 h-10 rounded-lg bg-orange-50 text-primary flex items-center justify-center mb-4">
            <Icon size={20} />
        </div>
        <h3 className="font-bold text-main mb-1">{title}</h3>
        <p className="text-sm text-secondary mb-4">{desc}</p>
        <ul className="text-xs text-muted space-y-1 mb-6 flex-1">
            {items.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                    {item}
                </li>
            ))}
        </ul>
        <button className="btn btn-outline w-full text-sm">{action}</button>
    </div>
);

export default ScraperDetail;
