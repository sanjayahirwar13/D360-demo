import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, MoreHorizontal, Play, Pause } from 'lucide-react';

const MOCK_SCRAPERS = [
    { id: 1, name: 'Amazon Products', env: 'Production', status: 'Success', lastRun: '5m ago', records: '1,247', sr: '98%', dq: '96%', acc: '94%', owner: 'Data Eng', next: 'in 55m' },
    { id: 2, name: 'Ebay Listings', env: 'Production', status: 'Warning', lastRun: '2h ago', records: '850', sr: '92%', dq: '88%', acc: '90%', owner: 'Data Eng', next: 'in 2h' },
    { id: 3, name: 'Walmart API', env: 'Testing', status: 'Success', lastRun: '10m ago', records: '3,400', sr: '100%', dq: '99%', acc: '98%', owner: 'John Doe', next: 'in 10m' },
    { id: 4, name: 'Court Cases MX', env: 'Production', status: 'Failed', lastRun: '4h ago', records: '0', sr: '40%', dq: '-', acc: '-', owner: 'Legal Team', next: 'Paused' },
    { id: 5, name: 'Twitter Sentiment', env: 'Testing', status: 'Idle', lastRun: '1d ago', records: '500', sr: '95%', dq: '92%', acc: '85%', owner: 'AI Team', next: 'Manual' },
    { id: 6, name: 'My New Scraper', env: 'Testing', status: 'Unknown', lastRun: 'Not yet run', records: '-', sr: '-', dq: '-', acc: '-', owner: 'Me', next: '-' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        Success: 'badge-success',
        Warning: 'badge-warning',
        Failed: 'badge-danger',
        Idle: 'badge-neutral',
        Unknown: 'badge-neutral',
    };
    return <span className={`badge ${styles[status] || styles.Unknown}`}>{status}</span>;
};

const EnvBadge = ({ env }) => (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${env === 'Production' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
        {env === 'Production' ? 'PROD' : 'TEST'}
    </span>
);

const ScraperList = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[var(--text-main)]">Scrapers</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Manage and monitor your web scraping operations</p>
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or source..."
                        className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full"
                    />
                </div>
                <div className="flex gap-2">
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Environments</option>
                        <option>Production</option>
                        <option>Testing</option>
                    </select>
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Status</option>
                        <option>Success</option>
                        <option>Failed</option>
                    </select>
                    <button className="btn btn-primary gap-2 shadow-sm">
                        <Plus size={18} /> New Scraper
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Status</th>
                                <th>Last Run</th>
                                <th>Records</th>
                                <th>Success (24h)</th>
                                <th>Data Quality</th>
                                <th>Accuracy</th>
                                <th>Owner</th>
                                <th>Next Run</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_SCRAPERS.map(scraper => (
                                <tr
                                    key={scraper.id}
                                    onClick={() => navigate(`/scrapers/${scraper.id}`)}
                                    className="cursor-pointer group transition-colors hover:bg-orange-50/30"
                                >
                                    <td>
                                        <div className="flex flex-col">
                                            <span className="font-medium text-[var(--text-main)]">{scraper.name}</span>
                                            <div className="mt-1"><EnvBadge env={scraper.env} /></div>
                                        </div>
                                    </td>
                                    <td><StatusBadge status={scraper.status} /></td>
                                    <td className="text-[var(--text-secondary)]">{scraper.lastRun}</td>
                                    <td className="font-medium font-['Outfit']">{scraper.records}</td>
                                    <td>
                                        <div className="flex items-center gap-1">
                                            {scraper.sr}
                                            {scraper.sr !== '-' && (
                                                <span className="text-xs text-[var(--success)]">↑</span>
                                            )}
                                        </div>
                                    </td>
                                    <td>{scraper.dq}</td>
                                    <td>{scraper.acc}</td>
                                    <td className="text-[var(--text-secondary)]">{scraper.owner}</td>
                                    <td className="text-[var(--text-secondary)] text-xs">{scraper.next}</td>
                                    <td>
                                        <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                                            <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--primary)] hover:bg-orange-50 rounded-lg transition-colors" title="Run Now">
                                                <Play size={16} />
                                            </button>
                                            <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--primary)] hover:bg-orange-50 rounded-lg transition-colors">
                                                <MoreHorizontal size={16} />
                                            </button>
                                        </div>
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

export default ScraperList;
