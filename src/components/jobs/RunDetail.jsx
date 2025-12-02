import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Server, AlertTriangle, FileText, Terminal } from 'lucide-react';

const RunDetail = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/jobs" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-2xl font-bold text-main">Run #job_20251201_143015</h1>
                        <span className="badge badge-success">Success</span>
                        <span className="text-xs font-medium px-2 py-0.5 rounded bg-green-100 text-green-700">PROD</span>
                    </div>
                    <div className="text-sm text-secondary flex items-center gap-4">
                        <span>Amazon Products</span>
                        <span className="flex items-center gap-1"><Server size={14} /> scrapyd-prod-1</span>
                        <span>Started: 5m ago</span>
                        <span>Duration: 3m 12s</span>
                    </div>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <MetricCard title="Records" value="1,247" sub="↑ 3%" />
                <MetricCard title="Data Quality" value="96%" sub="Required fields" />
                <MetricCard title="Accuracy" value="94%" sub="HTML valid" />
                <MetricCard title="Duplicates" value="12" sub="2.4%" />
                <MetricCard title="Avg Resp" value="450ms" sub="HTTP" />
                <MetricCard title="Errors" value="3" sub="Non-fatal" color="text-warning" />
            </div>

            {/* Timeline */}
            <div className="card">
                <h3 className="text-sm font-bold text-muted uppercase mb-4">Execution Timeline</h3>
                <div className="flex items-center justify-between relative">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>
                    <TimelineStep label="Queued" time="14:30:00" status="done" />
                    <TimelineStep label="Started" time="14:30:15" status="done" />
                    <TimelineStep label="Running" time="14:31:00" status="done" />
                    <TimelineStep label="Finished" time="14:33:27" status="done" />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Logs & Errors (Left 2/3) */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {/* Problem Summary (if failed/warning) */}
                    <div className="card border-l-4 border-l-warning">
                        <h3 className="font-bold text-main mb-2 flex items-center gap-2">
                            <AlertTriangle size={18} className="text-warning" /> Issues Detected
                        </h3>
                        <ul className="list-disc list-inside text-sm text-secondary space-y-1 ml-1">
                            <li>HTTP errors: 15 requests returned 500 from source</li>
                            <li>Duplicates: 12 (2.4% of records)</li>
                        </ul>
                    </div>

                    {/* Logs Panel */}
                    <div className="card flex flex-col h-[400px]">
                        <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
                            <div className="flex gap-4">
                                <button className="text-sm font-bold text-primary border-b-2 border-primary pb-2 -mb-2.5">Scraper Logs</button>
                                <button className="text-sm font-medium text-secondary hover:text-main pb-2">Server Logs</button>
                            </div>
                            <div className="flex gap-2">
                                <button className="btn btn-ghost btn-sm p-1"><Terminal size={16} /></button>
                            </div>
                        </div>
                        <div className="flex-1 bg-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 overflow-y-auto">
                            <div className="text-slate-500">2025-12-01 14:30:15 [INFO] Spider opened</div>
                            <div className="text-slate-500">2025-12-01 14:30:16 [INFO] Crawled (200) &lt;GET https://amazon.com/products&gt; (referer: None)</div>
                            <div>2025-12-01 14:30:18 [DEBUG] Scraped item: Sony Headphones...</div>
                            <div className="text-yellow-400">2025-12-01 14:31:05 [WARN] Retrying request to https://amazon.com/p/123 (500)</div>
                            <div className="text-yellow-400">2025-12-01 14:31:06 [WARN] Retrying request to https://amazon.com/p/123 (500)</div>
                            <div className="text-red-400">2025-12-01 14:31:08 [ERROR] Gave up retrying https://amazon.com/p/123</div>
                            <div>2025-12-01 14:33:27 [INFO] Spider closed (finished)</div>
                            <div className="text-green-400">2025-12-01 14:33:27 [INFO] Dumping Scraper Stats...</div>
                        </div>
                    </div>
                </div>

                {/* Sidebar (Right 1/3) */}
                <div className="flex flex-col gap-6">
                    {/* HTTP Stats */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-main mb-3">HTTP Statistics</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between border-b border-border pb-2">
                                <span className="text-secondary">Total Requests</span>
                                <span className="font-mono font-medium">1,200</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-success">2xx Success</span>
                                <span className="font-mono">1,050</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-info">3xx Redirect</span>
                                <span className="font-mono">10</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-warning">4xx Client Err</span>
                                <span className="font-mono">100</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-danger">5xx Server Err</span>
                                <span className="font-mono">40</span>
                            </div>
                        </div>
                    </div>

                    {/* Resource Usage */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-main mb-3">Resource Usage</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span>CPU Peak</span>
                                    <span>65%</span>
                                </div>
                                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-info" style={{ width: '65%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span>Memory Peak</span>
                                    <span>1.2 GB</span>
                                </div>
                                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary" style={{ width: '40%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ title, value, sub, color }) => (
    <div className="card p-4">
        <div className="text-xs font-medium text-muted uppercase mb-1">{title}</div>
        <div className={`text-xl font-bold text-main mb-1 ${color}`}>{value}</div>
        <div className="text-xs text-secondary">{sub}</div>
    </div>
);

const TimelineStep = ({ label, time, status }) => (
    <div className="flex flex-col items-center bg-card z-10 px-2">
        <div className={`w-3 h-3 rounded-full mb-2 ${status === 'done' ? 'bg-success' : 'bg-slate-300'}`}></div>
        <div className="text-xs font-bold text-main">{label}</div>
        <div className="text-[10px] text-secondary">{time}</div>
    </div>
);

export default RunDetail;
