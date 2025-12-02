import React from 'react';
import SummaryCards from '../components/dashboard/SummaryCards';
import ScraperHealthTable from '../components/dashboard/ScraperHealthTable';
import { TrendCharts, IncidentsPanel, RiskPanel } from '../components/dashboard/Panels';

const Dashboard = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[var(--text-main)]">Dashboard</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Monitor your scraping operations and system health</p>
            </div>

            {/* 1. Top Summary */}
            <SummaryCards />

            {/* 2. Scraper Health Table - Full Width */}
            <ScraperHealthTable />

            {/* 3. Bottom Row: Active Incidents + Risk Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <IncidentsPanel />
                <RiskPanel />
            </div>

            {/* 4. Trend Charts - Full Width Row */}
            <TrendCharts />
        </div>
    );
};

export default Dashboard;