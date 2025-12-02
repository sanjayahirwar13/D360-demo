import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Play, Clock, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

const MOCK_JOBS = [
    { id: 'job_20251201_143015', scraper: 'Amazon Products', env: 'Production', status: 'Success', started: '5m ago', duration: '3m 12s', records: '1,247', errors: '0', server: 'scrapyd-prod-1' },
    { id: 'job_20251201_142510', scraper: 'Ebay Listings', env: 'Production', status: 'Warning', started: '2h ago', duration: '5m 45s', records: '850', errors: '2', server: 'scrapyd-prod-1' },
    { id: 'job_20251201_120000', scraper: 'Court Cases MX', env: 'Production', status: 'Failed', started: '4h ago', duration: '1m 05s', records: '0', errors: '15', server: 'ssh-vm-eu1' },
    { id: 'job_20251201_113000', scraper: 'Walmart API', env: 'Testing', status: 'Success', started: '5h ago', duration: '45s', records: '500', errors: '0', server: 'scrapyd-test-1' },
    { id: 'job_20251201_100000', scraper: 'Twitter Sentiment', env: 'Testing', status: 'Running', started: '2m ago', duration: '-', records: '120...', errors: '0', server: 'scrapyd-test-1' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        Success: 'badge-success',
        Warning: 'badge-warning',
        Failed: 'badge-danger',
        Running: 'badge-info',
        Pending: 'badge-neutral',
        Cancelled: 'badge-neutral',
    };
    return <span className={`badge ${styles[status]}`}>{status}</span>;
};

const JobList = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[var(--text-main)]">Jobs</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Execution history across all scrapers and servers</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard title="Total Runs (24h)" value="127" icon={Play} color="text-[var(--text-secondary)]" />
                <MetricCard title="Success Rate" value="94%" icon={CheckCircle} color="text-[var(--success)]" />
                <MetricCard title="Failed Runs" value="8" icon={AlertTriangle} color="text-[var(--danger)]" />
                <MetricCard title="Avg Duration" value="3m 45s" icon={Clock} color="text-[var(--text-secondary)]" />
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                    <input
                        type="text"
                        placeholder="Search by scraper, run ID, or server..."
                        className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full"
                    />
                </div>
                <div className="flex gap-2">
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Status</option>
                        <option>Success</option>
                        <option>Failed</option>
                        <option>Running</option>
                    </select>
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Environments</option>
                        <option>Production</option>
                        <option>Testing</option>
                    </select>
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>Last 24h</option>
                        <option>Last 7 days</option>
                        <option>Last 30 days</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Run ID</th>
                                <th>Scraper</th>
                                <th>Status</th>
                                <th>Started</th>
                                <th>Duration</th>
                                <th>Records</th>
                                <th>Errors</th>
                                <th>Server</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_JOBS.map(job => (
                                <tr
                                    key={job.id}
                                    onClick={() => navigate(`/jobs/${job.id}`)}
                                    className="cursor-pointer group transition-colors hover:bg-orange-50/30"
                                >
                                    <td className="font-mono text-xs text-[var(--text-secondary)]">{job.id}</td>
                                    <td>
                                        <div className="flex flex-col">
                                            <span className="font-medium text-[var(--text-main)]">{job.scraper}</span>
                                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded w-fit uppercase mt-1 ${job.env === 'Production' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                                                {job.env === 'Production' ? 'PROD' : 'TEST'}
                                            </span>
                                        </div>
                                    </td>
                                    <td><StatusBadge status={job.status} /></td>
                                    <td className="text-[var(--text-secondary)]">{job.started}</td>
                                    <td className="text-[var(--text-secondary)]">{job.duration}</td>
                                    <td className="font-medium font-['Outfit']">{job.records}</td>
                                    <td>
                                        {job.errors !== '0' ? (
                                            <span className="text-[var(--danger)] font-medium">{job.errors}</span>
                                        ) : (
                                            <span className="text-[var(--text-muted)]">-</span>
                                        )}
                                    </td>
                                    <td className="text-[var(--text-secondary)] text-xs">{job.server}</td>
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

export default JobList;
