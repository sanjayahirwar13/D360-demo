import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Database, HardDrive, ArrowRight, Eye, LayoutDashboard, FolderOpen, Plus, Cloud } from 'lucide-react';
import AddDatabaseInstanceForm from '../forms/AddDatabaseInstanceForm';
import AddCloudStorageForm from '../forms/AddCloudStorageForm';

const MOCK_DESTINATIONS = [
    { id: 1, name: 'db_main.products', type: 'Collection', scrapers: 3, lastInsert: '5m ago', rec24h: '8,432', total: '120k', techDate: 'OK', dup: '2.4%', dq: '97%', size: '450 MB', status: 'Healthy', category: 'database' },
    { id: 2, name: 'db_main.orders', type: 'Collection', scrapers: 1, lastInsert: '3h ago', rec24h: '2,100', total: '45k', techDate: 'OK', dup: '0.5%', dq: '99%', size: '120 MB', status: 'Healthy', category: 'database' },
    { id: 3, name: 's3://archive/cases', type: 'Cloud Storage', scrapers: 1, lastInsert: '2d ago', rec24h: '0', total: '1.2M', techDate: 'Stale 5d', dup: '12%', dq: '85%', size: '2.3 GB', status: 'Warning', category: 'storage' },
    { id: 4, name: 'db_analytics.stats', type: 'Collection', scrapers: 2, lastInsert: '1m ago', rec24h: '500', total: '10k', techDate: 'OK', dup: '0%', dq: '100%', size: '50 MB', status: 'Healthy', category: 'database' },
    { id: 5, name: 's3://raw-data/images', type: 'Cloud Storage', scrapers: 4, lastInsert: '10m ago', rec24h: '50k', total: '5.6M', techDate: 'OK', dup: '0%', dq: '100%', size: '1.5 TB', status: 'Healthy', category: 'storage' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        Healthy: 'badge-success',
        Warning: 'badge-warning',
        Critical: 'badge-danger',
    };
    return <span className={`badge ${styles[status]}`}>{status}</span>;
};

const DataflowList = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('database'); // 'database' or 'storage'
    const [showDatabaseForm, setShowDatabaseForm] = useState(false);
    const [showCloudStorageForm, setShowCloudStorageForm] = useState(false);

    const filteredDestinations = MOCK_DESTINATIONS.filter(dest => dest.category === activeTab);

    return (
        <>
            <div className="flex flex-col gap-6">
                {/* Header & Filters */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-main">Dataflow</h1>
                        <div className="text-sm text-secondary">Monitor destinations and data quality</div>
                    </div>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setShowDatabaseForm(true)}
                            className="btn btn-secondary gap-2"
                        >
                            <Plus size={16} />
                            Add Database
                        </button>
                        <button 
                            onClick={() => setShowCloudStorageForm(true)}
                            className="btn btn-primary gap-2"
                        >
                            <Cloud size={16} />
                            Add Cloud Storage
                        </button>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                            <input
                                type="text"
                                placeholder="Search by destination or scraper..."
                                className="pl-10 pr-4 py-2.5 rounded-xl border border-transparent bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full placeholder:text-slate-400"
                            />
                        </div>
                        <div className="flex gap-2">
                            <select className="px-3 py-2.5 rounded-xl border border-transparent bg-white shadow-sm text-sm text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 cursor-pointer hover:bg-slate-50">
                                <option>All Status</option>
                                <option>Healthy</option>
                                <option>Warning</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="border-b border-border">
                    <div className="flex gap-6">
                        <button
                            onClick={() => setActiveTab('database')}
                            className={`pb-3 px-1 text-sm font-medium transition-all relative ${activeTab === 'database' ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'}`}
                        >
                            <div className="flex items-center gap-2">
                                <Database size={16} />
                                Databases
                            </div>
                            {activeTab === 'database' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--primary)] rounded-t-full"></div>}
                        </button>
                        <button
                            onClick={() => setActiveTab('storage')}
                            className={`pb-3 px-1 text-sm font-medium transition-all relative ${activeTab === 'storage' ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'}`}
                        >
                            <div className="flex items-center gap-2">
                                <HardDrive size={16} />
                                Cloud Storage
                            </div>
                            {activeTab === 'storage' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--primary)] rounded-t-full"></div>}
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="card p-0 overflow-hidden">
                    <div className="table-container">
                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th>Destination Name</th>
                                    <th>Used By</th>
                                    <th>Last Insert</th>
                                    {activeTab === 'database' && <th>24h Records</th>}
                                    <th>Total</th>
                                    {activeTab === 'database' && <th>Tech Date</th>}
                                    {activeTab === 'database' && <th>Duplicates</th>}
                                    {activeTab === 'database' && <th>Quality</th>}
                                    <th>Size</th>
                                    <th>Status</th>
                                    <th className="text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredDestinations.map(dest => (
                                    <tr
                                        key={dest.id}
                                        className="group transition-colors hover:bg-orange-50/30"
                                    >
                                        <td>
                                            <div className="font-medium text-[var(--text-main)]">{dest.name}</div>
                                        </td>
                                        <td className="text-[var(--text-secondary)]">{dest.scrapers} scrapers</td>
                                        <td className="text-[var,--text-secondary)]">{dest.lastInsert}</td>
                                        {activeTab === 'database' && <td className="font-medium font-['Outfit']">{dest.rec24h}</td>}
                                        <td className="text-[var,--text-secondary)]">{dest.total}</td>
                                        {activeTab === 'database' && (
                                            <td>
                                                <span className={dest.techDate.includes('Stale') ? 'text-[var(--warning)] font-medium' : 'text-[var(--success)]'}>
                                                    {dest.techDate}
                                                </span>
                                            </td>
                                        )}
                                        {activeTab === 'database' && <td className="text-[var,--text-secondary)]">{dest.dup}</td>}
                                        {activeTab === 'database' && <td className="text-[var,--text-secondary)]">{dest.dq}</td>}
                                        <td className="text-[var,--text-secondary)]">{dest.size}</td>
                                        <td><StatusBadge status={dest.status} /></td>
                                        <td className="text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                {activeTab === 'database' ? (
                                                    <>
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); navigate(`/dataflow/database/${dest.id}/documents`); }}
                                                            className="btn btn-sm btn-secondary flex items-center gap-1.5"
                                                        >
                                                            <Eye size={14} />
                                                            View Document
                                                        </button>
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); navigate(`/dataflow/database/${dest.id}`); }}
                                                            className="btn btn-sm btn-primary flex items-center gap-1.5"
                                                        >
                                                            <LayoutDashboard size={14} />
                                                            View Database
                                                        </button>
                                                    </>
                                                ) : (
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); navigate(`/dataflow/storage/${dest.id}`); }}
                                                        className="btn btn-sm btn-primary flex items-center gap-1.5"
                                                    >
                                                        <FolderOpen size={14} />
                                                        View Bucket Content
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Forms */}
            <AddDatabaseInstanceForm 
                isOpen={showDatabaseForm} 
                onClose={() => setShowDatabaseForm(false)} 
            />
            <AddCloudStorageForm 
                isOpen={showCloudStorageForm} 
                onClose={() => setShowCloudStorageForm(false)} 
            />
        </>
    );
};

export default DataflowList;
