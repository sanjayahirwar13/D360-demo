import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Search, Activity, Zap, Clock, CheckCircle, XCircle } from 'lucide-react';

const IncidentDetail = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/incidents" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-2xl font-bold text-main">Duplicate Spike on db_main.products</h1>
                        <span className="badge badge-danger">Critical</span>
                        <span className="text-xs font-medium px-2 py-0.5 rounded bg-green-100 text-green-700">PROD</span>
                    </div>
                    <div className="text-sm text-secondary">
                        Affected: <strong>Scraper Amazon Products</strong> → <strong>Destination db_main.products</strong> · Detected: 2h ago
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Diagnosis Flow (Left 2/3) */}
                <div className="lg:col-span-2 flex flex-col gap-6">

                    {/* Step 1: What Failed */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold">1</div>
                            What Failed?
                        </h3>
                        <div className="space-y-2">
                            <Symptom status="error" text="Data Insertion Failed" />
                            <Symptom status="warning" text="Volume: 45 records (expected ~200)" />
                            <Symptom status="warning" text="Accuracy: 78% (threshold: 95% HTML)" />
                            <Symptom status="warning" text="Duplicates: 12 (26% of records)" />
                            <Symptom status="warning" text="Technical Date: Stale (last: 2024-01-10)" />
                            <Symptom status="success" text="HTTP Status: OK" />
                            <Symptom status="warning" text="Runtime: 8m (baseline 3m)" />
                        </div>
                    </div>

                    {/* Step 2: Why It Failed */}
                    <div className="card bg-slate-50 border-primary/20">
                        <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">2</div>
                            Root Cause Analysis
                        </h3>
                        <div className="flex gap-4">
                            <Search className="text-primary shrink-0" size={24} />
                            <div className="text-sm text-secondary leading-relaxed">
                                Target site returned pagination errors after page 3. CSS selector <code className="bg-slate-200 px-1 rounded">.product-card</code> found 0 matches. Likely site structure changed, causing low volume and stale technical dates.
                            </div>
                        </div>
                    </div>

                    {/* Step 3: Comparison */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold">3</div>
                            Compare to Last Success
                        </h3>
                        <div className="grid grid-cols-2 gap-8">
                            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                                <div className="text-xs font-bold text-green-700 uppercase mb-3">Last Success (4h ago)</div>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between"><span>Records</span> <span className="font-medium">198</span></div>
                                    <div className="flex justify-between"><span>Accuracy</span> <span className="font-medium">96%</span></div>
                                    <div className="flex justify-between"><span>Duplicates</span> <span className="font-medium">0</span></div>
                                    <div className="flex justify-between"><span>Errors</span> <span className="font-medium">0</span></div>
                                </div>
                            </div>
                            <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                                <div className="text-xs font-bold text-red-700 uppercase mb-3">This Run (Problematic)</div>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between"><span>Records</span> <span className="font-medium text-danger">45</span></div>
                                    <div className="flex justify-between"><span>Accuracy</span> <span className="font-medium text-warning">78%</span></div>
                                    <div className="flex justify-between"><span>Duplicates</span> <span className="font-medium text-warning">12 (26%)</span></div>
                                    <div className="flex justify-between"><span>Errors</span> <span className="font-medium text-danger">5</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-4 mt-4 text-sm text-primary">
                            <button className="hover:underline">View Diff</button>
                            <button className="hover:underline">View Logs</button>
                            <button className="hover:underline">View Sample Data</button>
                        </div>
                    </div>

                </div>

                {/* Sidebar (Right 1/3) */}
                <div className="flex flex-col gap-6">
                    {/* Quick Actions */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                            <Zap size={18} className="text-warning" /> Quick Actions
                        </h3>
                        <div className="flex flex-col gap-2">
                            <button className="btn btn-primary w-full justify-start gap-2 text-sm"><Zap size={14} /> Re-run scraper now</button>
                            <button className="btn btn-outline w-full justify-start gap-2 text-sm"><FileText size={14} /> View full error logs</button>
                            <button className="btn btn-outline w-full justify-start gap-2 text-sm"><AlertTriangle size={14} /> Alert team via Slack</button>
                            <button className="btn btn-outline w-full justify-start gap-2 text-sm"><Clock size={14} /> Disable scheduler</button>
                        </div>
                    </div>

                    {/* Historical Context */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                            <Activity size={18} className="text-secondary" /> Historical Context
                        </h3>
                        <div className="mb-4">
                            <div className="text-xs text-muted uppercase mb-2">Last 10 Runs</div>
                            <div className="flex gap-1 mb-1">
                                {[1, 1, 1, 1, 0, 0, 1, 1, 1, 0].map((s, i) => (
                                    <div key={i} className={`w-3 h-3 rounded-full ${s ? 'bg-success' : 'bg-danger'}`}></div>
                                ))}
                            </div>
                            <div className="text-xs text-secondary">Success Rate: 70% (trending down)</div>
                        </div>
                        <div>
                            <div className="text-xs text-muted uppercase mb-2">Recent Issues</div>
                            <ul className="list-disc list-inside text-xs text-secondary space-y-1">
                                <li>Pagination errors (3x)</li>
                                <li>Timeout errors (2x)</li>
                                <li>Accuracy drops (2x)</li>
                            </ul>
                        </div>
                    </div>

                    {/* Metadata */}
                    <div className="card bg-slate-50 border-none">
                        <div className="space-y-2 text-xs text-secondary">
                            <div className="flex justify-between"><span>ID</span> <span className="font-mono">INC-2025-0012</span></div>
                            <div className="flex justify-between"><span>Owner</span> <span>Data Eng Team</span></div>
                            <div className="flex justify-between"><span>Status</span> <span className="font-bold text-primary">Open</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Symptom = ({ status, text }) => {
    const icons = {
        error: <XCircle size={16} className="text-danger" />,
        warning: <AlertTriangle size={16} className="text-warning" />,
        success: <CheckCircle size={16} className="text-success" />,
    };
    return (
        <div className="flex items-center gap-3 text-sm text-secondary">
            {icons[status]}
            <span>{text}</span>
        </div>
    );
};

export default IncidentDetail;
