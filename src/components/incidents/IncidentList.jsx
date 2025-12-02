import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, AlertTriangle, AlertCircle, ArrowRight, Bell } from 'lucide-react';

const MOCK_INCIDENTS = [
    { id: 'INC-2025-0012', sev: 'Critical', type: 'Repeated Failure', comp: 'Scraper: Court Cases MX', env: 'Production', detected: '2h ago', lastSeen: '5m ago', impact: 'No data for 4 hours', status: 'Open' },
    { id: 'INC-2025-0011', sev: 'Warning', type: 'Volume Anomaly', comp: 'Destination: db_main.orders', env: 'Production', detected: '30m ago', lastSeen: '5m ago', impact: '70% drop vs baseline', status: 'Open' },
    { id: 'INC-2025-0010', sev: 'Critical', type: 'Source Blocked', comp: 'Source: amazon.com', env: 'Production', detected: '15m ago', lastSeen: '1m ago', impact: '403 Forbidden', status: 'Open' },
    { id: 'INC-2025-0009', sev: 'Warning', type: 'Data Quality Drop', comp: 'Scraper: Ebay Listings', env: 'Production', detected: '1d ago', lastSeen: '2h ago', impact: 'Quality < 90%', status: 'Snoozed' },
];

const SeverityBadge = ({ sev }) => {
    return (
        <span className={`badge ${sev === 'Critical' ? 'badge-danger' : 'badge-warning'}`}>
            {sev === 'Critical' ? 'Critical' : 'Warning'}
        </span>
    );
};

const EnvBadge = ({ env }) => (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${env === 'Production' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
        {env === 'Production' ? 'PROD' : 'TEST'}
    </span>
);

const IncidentList = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[var(--text-main)]">Incidents</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Active problems across scrapers, sources, and destinations</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard title="Open Incidents" value="12" icon={AlertTriangle} color="text-[var(--danger)]" />
                <MetricCard title="Critical" value="3" icon={AlertCircle} color="text-[var(--danger)]" />
                <MetricCard title="Warnings" value="9" icon={AlertTriangle} color="text-[var(--warning)]" />
                <MetricCard title="Affected Scrapers" value="2" icon={Bell} color="text-[var(--text-secondary)]" />
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                    <input
                        type="text"
                        placeholder="Search by scraper, source, or issue type..."
                        className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full"
                    />
                </div>
                <div className="flex gap-2">
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Severity</option>
                        <option>Critical</option>
                        <option>Warning</option>
                    </select>
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Issue Types</option>
                        <option>Repeated Failure</option>
                        <option>Volume Anomaly</option>
                        <option>Data Quality Drop</option>
                    </select>
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Environments</option>
                        <option>Production</option>
                        <option>Testing</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Severity</th>
                                <th>Issue Type</th>
                                <th>Affected Component</th>
                                <th>Env</th>
                                <th>Detected</th>
                                <th>Last Seen</th>
                                <th>Business Impact</th>
                                <th>Status</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_INCIDENTS.map(inc => (
                                <tr
                                    key={inc.id}
                                    onClick={() => navigate(`/incidents/${inc.id}`)}
                                    className="cursor-pointer group transition-colors hover:bg-orange-50/30"
                                >
                                    <td><SeverityBadge sev={inc.sev} /></td>
                                    <td className="font-medium text-[var(--text-main)]">{inc.type}</td>
                                    <td className="text-[var(--text-secondary)]">{inc.comp}</td>
                                    <td><EnvBadge env={inc.env} /></td>
                                    <td className="text-[var(--text-secondary)]">{inc.detected}</td>
                                    <td className="text-[var(--text-secondary)]">{inc.lastSeen}</td>
                                    <td className="text-[var(--text-secondary)]">{inc.impact}</td>
                                    <td>
                                        <span className={`text-xs font-bold ${inc.status === 'Open' ? 'text-[var(--primary)]' : 'text-[var(--text-muted)]'}`}>
                                            {inc.status}
                                        </span>
                                    </td>
                                    <td className="text-right">
                                        <button className="p-2 text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-orange-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                                            <ArrowRight size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ title, value, icon: Icon, color }) => (
    <div className="card flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full bg-[var(--primary-light)] flex items-center justify-center ${color}`}>
            <Icon size={24} />
        </div>
        <div>
            <div className="text-xs font-medium text-[var(--text-muted)] uppercase">{title}</div>
            <div className="text-2xl font-bold text-[var(--text-main)] font-['Outfit']">{value}</div>
        </div>
    </div>
);

export default IncidentList;
