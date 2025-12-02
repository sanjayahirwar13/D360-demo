import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Globe, Server, AlertTriangle, Clock, Activity, FileText } from 'lucide-react';

const SourceDetail = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/sources" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-2xl font-bold text-main">Amazon Products Site</h1>
                        <span className="badge badge-success">Accessible</span>
                        <span className="badge badge-neutral flex items-center gap-1"><Globe size={12} /> Website</span>
                    </div>
                    <div className="text-sm text-secondary">
                        https://www.amazon.com/products/*
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <MetricCard title="Used By" value="3" sub="Scrapers" />
                <MetricCard title="Last Checked" value="5m ago" sub="12:45 PM" />
                <MetricCard title="Avg Response" value="450ms" sub="Last 50 reqs" />
                <MetricCard title="Last HTTP" value="200 OK" sub="98% Success" color="text-success" />
                <MetricCard title="Coverage" value="92%" sub="Target 95%" />
                <MetricCard title="Last Change" value="2d ago" sub="Structure" color="text-warning" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content (Left 2/3) */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {/* Scrapers Using This Source */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Scrapers using this source</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-50 text-xs uppercase text-muted">
                                    <tr>
                                        <th className="px-4 py-2 text-left">Scraper</th>
                                        <th className="px-4 py-2 text-left">Env</th>
                                        <th className="px-4 py-2 text-left">Last Run</th>
                                        <th className="px-4 py-2 text-left">Records</th>
                                        <th className="px-4 py-2 text-left">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm divide-y divide-border">
                                    <tr>
                                        <td className="px-4 py-3 font-medium">Amazon Products</td>
                                        <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">PROD</span></td>
                                        <td className="px-4 py-3 text-secondary">5m ago</td>
                                        <td className="px-4 py-3">1,247</td>
                                        <td className="px-4 py-3"><span className="badge badge-success">Success</span></td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium">Deals Aggregator</td>
                                        <td className="px-4 py-3"><span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">TEST</span></td>
                                        <td className="px-4 py-3 text-secondary">1h ago</td>
                                        <td className="px-4 py-3">500</td>
                                        <td className="px-4 py-3"><span className="badge badge-success">Success</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Structure & Change History */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Structure & Change History</h3>
                        <div className="space-y-4">
                            <div className="p-3 bg-slate-50 rounded border border-border">
                                <div className="text-sm font-medium mb-1">Current Selectors</div>
                                <div className="text-xs font-mono text-secondary">
                                    .product-card, .product-title, .price, .rating-stars
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex gap-3">
                                    <div className="flex flex-col items-center">
                                        <div className="w-2 h-2 rounded-full bg-warning mt-1.5"></div>
                                        <div className="w-0.5 h-full bg-slate-100 my-1"></div>
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium">Structure Changed</div>
                                        <div className="text-xs text-secondary mb-1">2025-11-30 · 2 days ago</div>
                                        <div className="text-sm text-secondary">Product card layout changed; price selector broke.</div>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <div className="flex flex-col items-center">
                                        <div className="w-2 h-2 rounded-full bg-slate-300 mt-1.5"></div>
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium">Pagination Pattern Update</div>
                                        <div className="text-xs text-secondary mb-1">2025-10-15</div>
                                        <div className="text-sm text-secondary">Pagination changed from page= to p= parameter.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar (Right 1/3) */}
                <div className="flex flex-col gap-6">
                    {/* Availability Chart */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-muted uppercase mb-4">Availability (7d)</h3>
                        <div className="h-32 bg-slate-50 rounded border border-border flex items-end justify-between px-2 pb-2 gap-1">
                            {[100, 98, 95, 100, 100, 92, 98].map((h, i) => (
                                <div key={i} className="w-full bg-success/20 rounded-t relative group">
                                    <div
                                        className={`absolute bottom-0 w-full rounded-t transition-all ${h < 95 ? 'bg-warning' : 'bg-success'}`}
                                        style={{ height: `${h}%` }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                        <div className="text-xs text-center text-secondary mt-2">98.5% Uptime</div>
                    </div>

                    {/* Response Time Chart */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-muted uppercase mb-4">Response Time (24h)</h3>
                        <div className="h-32 bg-slate-50 rounded border border-border flex items-end justify-between px-2 pb-2 gap-1">
                            {[40, 45, 60, 42, 38, 80, 45, 40, 42, 44, 41, 40].map((h, i) => (
                                <div key={i} className="w-full bg-primary/20 rounded-t relative group">
                                    <div
                                        className="bg-primary absolute bottom-0 w-full rounded-t transition-all"
                                        style={{ height: `${h}%` }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                        <div className="text-xs text-center text-secondary mt-2">Avg: 450ms</div>
                    </div>

                    {/* HTTP Summary */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-main mb-3">HTTP Status (24h)</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span>200 OK</span>
                                <span className="font-mono">1,250</span>
                            </div>
                            <div className="flex justify-between text-warning">
                                <span>403 Forbidden</span>
                                <span className="font-mono">12</span>
                            </div>
                            <div className="flex justify-between text-danger">
                                <span>500 Error</span>
                                <span className="font-mono">5</span>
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

export default SourceDetail;
