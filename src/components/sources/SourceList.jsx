import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Globe, Server, ArrowRight, AlertTriangle, Plus } from 'lucide-react';
import AddSourceForm from '../forms/AddSourceForm';

const MOCK_SOURCES = [
    { id: 1, name: 'Amazon Products Site', url: 'https://www.amazon.com/products/*', type: 'Website', usedBy: 3, status: 'Accessible', lastChecked: '5m ago', avgResp: '450ms', lastHttp: '200', coverage: '92%', change: 'No change' },
    { id: 2, name: 'Walmart API', url: 'https://api.walmart.com/v1/*', type: 'API', usedBy: 1, status: 'Accessible', lastChecked: '10m ago', avgResp: '1.2s', lastHttp: '200', coverage: '100%', change: 'No change' },
    { id: 3, name: 'Court Cases MX', url: 'https://courts.mx/cases/*', type: 'Website', usedBy: 1, status: 'Blocked', lastChecked: '2m ago', avgResp: '-', lastHttp: '403', coverage: '0%', change: 'No change' },
    { id: 4, name: 'Ebay Listings', url: 'https://www.ebay.com/sch/*', type: 'Website', usedBy: 1, status: 'Structure Changed', lastChecked: '1h ago', avgResp: '600ms', lastHttp: '200', coverage: '45%', change: 'Structure Changed' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        Accessible: 'badge-success',
        Blocked: 'badge-danger',
        'Structure Changed': 'badge-warning',
        Maintenance: 'badge-neutral',
    };
    return <span className={`badge ${styles[status]}`}>{status}</span>;
};

const TypeIcon = ({ type }) => {
    return type === 'API' ? <Server size={16} className="text-[var(--text-secondary)]" /> : <Globe size={16} className="text-[var(--text-secondary)]" />;
};

const SourceList = () => {
    const navigate = useNavigate();
    const [showSourceForm, setShowSourceForm] = useState(false);

    return (
        <>
            <div className="flex flex-col gap-6">
                {/* Header & Filters */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-main">Sources</h1>
                        <div className="text-sm text-secondary">Monitor website and API sources</div>
                    </div>
                    <button 
                        onClick={() => setShowSourceForm(true)}
                        className="btn btn-primary gap-2"
                    >
                        <Plus size={16} />
                        Add Source
                    </button>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                            <input
                                type="text"
                                placeholder="Search by domain, URL, or scraper..."
                                className="pl-10 pr-4 py-2.5 rounded-xl border border-transparent bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full placeholder:text-slate-400"
                            />
                        </div>
                        <div className="flex gap-2">
                            <select className="px-3 py-2.5 rounded-xl border border-transparent bg-white shadow-sm text-sm text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 cursor-pointer hover:bg-slate-50">
                                <option>All Types</option>
                                <option>Website</option>
                                <option>API</option>
                            </select>
                            <select className="px-3 py-2.5 rounded-xl border border-transparent bg-white shadow-sm text-sm text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 cursor-pointer hover:bg-slate-50">
                                <option>All Status</option>
                                <option>Accessible</option>
                                <option>Blocked</option>
                                <option>Structure Changed</option>
                            </select>
                        </div>
                    </div>
                </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Source Name / URL</th>
                                <th>Type</th>
                                <th>Used By</th>
                                <th>Status</th>
                                <th>Last Checked</th>
                                <th>Avg Resp</th>
                                <th>Last HTTP</th>
                                <th>Coverage</th>
                                <th>Change</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_SOURCES.map(source => (
                                <tr
                                    key={source.id}
                                    onClick={() => navigate(`/sources/${source.id}`)}
                                    className="cursor-pointer group transition-colors hover:bg-orange-50/30"
                                >
                                    <td>
                                        <div className="flex flex-col">
                                            <span className="font-medium text-[var(--text-main)]">{source.name}</span>
                                            <span className="text-xs text-[var(--text-secondary)] truncate max-w-[200px]">{source.url}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2 text-[var(--text-secondary)] text-sm">
                                            <TypeIcon type={source.type} />
                                            {source.type}
                                        </div>
                                    </td>
                                    <td className="text-[var(--text-secondary)]">{source.usedBy} scrapers</td>
                                    <td><StatusBadge status={source.status} /></td>
                                    <td className="text-[var(--text-secondary)]">{source.lastChecked}</td>
                                    <td className="text-[var(--text-secondary)]">{source.avgResp}</td>
                                    <td>
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-2 h-2 rounded-full ${source.lastHttp.startsWith('2') ? 'bg-[var(--success)]' : 'bg-[var(--danger)]'}`}></div>
                                            {source.lastHttp}
                                        </div>
                                    </td>
                                    <td>{source.coverage}</td>
                                    <td>
                                        {source.change !== 'No change' && (
                                            <span className="text-[var(--warning)] flex items-center gap-1 text-xs font-medium">
                                                <AlertTriangle size={12} /> {source.change}
                                            </span>
                                        )}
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

        {/* Form */}
        <AddSourceForm 
            isOpen={showSourceForm} 
            onClose={() => setShowSourceForm(false)} 
        />
    </>
    );
};

export default SourceList;
