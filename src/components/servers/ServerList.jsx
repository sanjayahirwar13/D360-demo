import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Server, Activity, ArrowRight, CheckCircle, AlertTriangle, XCircle, Plus } from 'lucide-react';

const MOCK_SERVERS = [
    { id: 1, name: 'scrapyd-prod-1', type: 'Scrapyd', status: 'Healthy', scrapers: 12, lastJob: '2m ago', avgDur: '3m 12s', errorRate: '0.5%' },
    { id: 2, name: 'scrapyd-prod-2', type: 'Scrapyd', status: 'Healthy', scrapers: 8, lastJob: '5m ago', avgDur: '2m 45s', errorRate: '0.2%' },
    { id: 3, name: 'ssh-vm-eu1', type: 'SSH', status: 'Degraded', scrapers: 4, lastJob: '10m ago', avgDur: '8m 20s', errorRate: '5.2%' },
    { id: 4, name: 'scrapyd-test-1', type: 'Scrapyd', status: 'Offline', scrapers: 0, lastJob: '2d ago', avgDur: '-', errorRate: '-' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        Healthy: 'badge-success',
        Degraded: 'badge-warning',
        Offline: 'badge-danger',
    };
    return <span className={`badge ${styles[status]}`}>{status}</span>;
};

const ServerList = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[var(--text-main)]">Servers</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Monitor server infrastructure and health</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard title="Total Servers" value="4" icon={Server} color="text-[var(--primary)]" />
                <MetricCard title="Healthy" value="2" icon={CheckCircle} color="text-[var(--success)]" />
                <MetricCard title="Degraded" value="1" icon={AlertTriangle} color="text-[var(--warning)]" />
                <MetricCard title="Offline" value="1" icon={XCircle} color="text-[var(--danger)]" />
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                    <input
                        type="text"
                        placeholder="Search by server name or type..."
                        className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full"
                    />
                </div>
                <div className="flex gap-2">
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Types</option>
                        <option>Scrapyd</option>
                        <option>Custom</option>
                    </select>
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Status</option>
                        <option>Healthy</option>
                        <option>Degraded</option>
                        <option>Offline</option>
                    </select>
                    <button className="btn btn-primary gap-2 shadow-sm">
                        <Plus size={18} /> Add Server
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Server Name</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th>Attached Scrapers</th>
                                <th>Last Job</th>
                                <th>Avg Duration</th>
                                <th>Error Rate</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_SERVERS.map(server => (
                                <tr
                                    key={server.id}
                                    onClick={() => navigate(`/servers/${server.id}`)}
                                    className="cursor-pointer group transition-colors hover:bg-orange-50/30"
                                >
                                    <td className="font-medium text-[var(--text-main)]">{server.name}</td>
                                    <td className="text-[var(--text-secondary)]">{server.type}</td>
                                    <td><StatusBadge status={server.status} /></td>
                                    <td className="text-[var(--text-secondary)]">{server.scrapers} scrapers</td>
                                    <td className="text-[var(--text-secondary)]">{server.lastJob}</td>
                                    <td className="text-[var(--text-secondary)]">{server.avgDur}</td>
                                    <td>
                                        <span className={server.status === 'Degraded' ? 'text-[var(--warning)] font-medium' : 'text-[var(--text-secondary)]'}>
                                            {server.errorRate}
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

export default ServerList;
