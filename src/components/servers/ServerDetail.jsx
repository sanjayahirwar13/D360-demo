import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Server, Activity, Cpu, HardDrive, Terminal } from 'lucide-react';

const ServerDetail = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/servers" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-2xl font-bold text-main">scrapyd-prod-1</h1>
                        <span className="badge badge-success">Healthy</span>
                        <span className="badge badge-neutral flex items-center gap-1"><Server size={12} /> Scrapyd</span>
                    </div>
                    <div className="text-sm text-secondary">
                        http://192.168.1.10:6800 · Uptime: 14d 2h
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricCard title="Active Jobs" value="3" icon={Activity} color="text-primary" />
                <MetricCard title="CPU Usage" value="45%" icon={Cpu} color="text-info" />
                <MetricCard title="Memory" value="2.4 GB" icon={HardDrive} color="text-warning" />
                <MetricCard title="Disk Space" value="120 GB" icon={HardDrive} color="text-success" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content (Left 2/3) */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {/* Running Scrapers */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Scrapers running on this server</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-50 text-xs uppercase text-muted">
                                    <tr>
                                        <th className="px-4 py-2 text-left">Scraper</th>
                                        <th className="px-4 py-2 text-left">Env</th>
                                        <th className="px-4 py-2 text-left">Last Run</th>
                                        <th className="px-4 py-2 text-left">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm divide-y divide-border">
                                    <tr>
                                        <td className="px-4 py-3 font-medium">Amazon Products</td>
                                        <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">PROD</span></td>
                                        <td className="px-4 py-3 text-secondary">5m ago</td>
                                        <td className="px-4 py-3"><span className="badge badge-success">Success</span></td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium">Ebay Listings</td>
                                        <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">PROD</span></td>
                                        <td className="px-4 py-3 text-secondary">2h ago</td>
                                        <td className="px-4 py-3"><span className="badge badge-warning">Warning</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Recent Jobs */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Recently Executed Jobs</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-50 text-xs uppercase text-muted">
                                    <tr>
                                        <th className="px-4 py-2 text-left">Job ID</th>
                                        <th className="px-4 py-2 text-left">Scraper</th>
                                        <th className="px-4 py-2 text-left">Result</th>
                                        <th className="px-4 py-2 text-left">Duration</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm divide-y divide-border">
                                    <tr>
                                        <td className="px-4 py-3 font-mono text-xs">#job_2025...</td>
                                        <td className="px-4 py-3">Amazon Products</td>
                                        <td className="px-4 py-3"><span className="badge badge-success">Success</span></td>
                                        <td className="px-4 py-3">3m 12s</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-mono text-xs">#job_2025...</td>
                                        <td className="px-4 py-3">Ebay Listings</td>
                                        <td className="px-4 py-3"><span className="badge badge-warning">Warning</span></td>
                                        <td className="px-4 py-3">5m 45s</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar (Right 1/3) */}
                <div className="flex flex-col gap-6">
                    {/* System Logs */}
                    <div className="card flex flex-col h-[400px]">
                        <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
                            <h3 className="font-bold text-main">System Logs</h3>
                            <Terminal size={16} className="text-secondary" />
                        </div>
                        <div className="flex-1 bg-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 overflow-y-auto">
                            <div className="text-slate-500">2025-12-02 10:00:01 [INFO] Scrapyd server started</div>
                            <div className="text-slate-500">2025-12-02 10:05:00 [INFO] Poll: 0 spiders running</div>
                            <div>2025-12-02 10:30:15 [INFO] Job 1234 started for project default</div>
                            <div>2025-12-02 10:33:27 [INFO] Job 1234 finished</div>
                            <div className="text-yellow-400">2025-12-02 11:00:00 [WARN] High memory usage detected (85%)</div>
                            <div>2025-12-02 11:05:00 [INFO] Memory usage normalized</div>
                        </div>
                    </div>

                    {/* Connectivity */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-main mb-3">Connectivity Tests</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span>Ping google.com</span>
                                <span className="text-success font-medium">12ms</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Database Access</span>
                                <span className="text-success font-medium">OK</span>
                            </div>
                            <div className="flex justify-between">
                                <span>S3 Access</span>
                                <span className="text-success font-medium">OK</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ title, value, icon: Icon, color }) => (
    <div className="card p-4 flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center ${color}`}>
            <Icon size={20} />
        </div>
        <div>
            <div className="text-xs font-medium text-muted uppercase">{title}</div>
            <div className="text-xl font-bold text-main">{value}</div>
        </div>
    </div>
);

export default ServerDetail;
