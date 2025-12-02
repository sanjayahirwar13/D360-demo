import React, { useState } from 'react';
import { Save, Bell, Shield, Database, Sliders, Mail, AlertCircle, Info, Check, X } from 'lucide-react';

const Settings = () => {
    const [hasChanges, setHasChanges] = useState(false);

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-main">Settings</h1>
                    <div className="text-sm text-secondary mt-1">Configure thresholds, environments, and alerts for this project</div>
                </div>
                {hasChanges && (
                    <button className="btn btn-primary gap-2">
                        <Save size={18} /> Save Changes
                    </button>
                )}
            </div>

            {/* Alert Thresholds Section */}
            <div className="card">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border)]">
                    <div className="w-10 h-10 rounded-xl bg-[var(--primary-light)] flex items-center justify-center">
                        <Sliders size={20} className="text-[var(--primary)]" />
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--text-main)]">Alert Thresholds</h3>
                        <p className="text-xs text-[var(--text-secondary)]">Define when incidents should be triggered</p>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Stale Scraper Alert */}
                    <SettingItem
                        label="Stale Scraper Alert"
                        description="If a scraper does not run for longer than this, we raise a 'Stale Scraper' incident."
                        example="Example: 6 hours = alert if scraper hasn't run since 09:00"
                    >
                        <div className="flex items-center gap-3">
                            <input 
                                type="number" 
                                defaultValue="6"
                                className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            />
                            <select className="px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                                <option>hours</option>
                                <option>days</option>
                            </select>
                        </div>
                    </SettingItem>

                    {/* Volume Drop Alert */}
                    <SettingItem
                        label="Volume Drop Alert"
                        description="Compares each run's records to the recent average. Alerts when volume is much lower."
                        example="Example: if average is 1,000 and we get 600 (60%), this triggers"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-[var(--text-secondary)]">Alert if insert count &lt;</span>
                            <div className="flex items-center gap-2">
                                <input 
                                    type="number" 
                                    defaultValue="70"
                                    min="0"
                                    max="100"
                                    className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                />
                                <span className="text-sm font-medium">%</span>
                            </div>
                            <span className="text-sm text-[var(--text-secondary)]">of average</span>
                        </div>
                    </SettingItem>

                    {/* Error Rate Alert */}
                    <SettingItem
                        label="Error Rate Alert"
                        description="Alerts when too many requests fail during a run."
                        example="Example: >15% of requests return 5xx or timeout"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-[var(--text-secondary)]">Alert if error rate &gt;</span>
                            <div className="flex items-center gap-2">
                                <input 
                                    type="number" 
                                    defaultValue="15"
                                    min="0"
                                    max="100"
                                    className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                />
                                <span className="text-sm font-medium">%</span>
                            </div>
                        </div>
                    </SettingItem>

                    {/* Data Quality Alert */}
                    <SettingItem
                        label="Data Quality Minimum"
                        description="We consider a record 'complete' only if all required fields are present and non-empty."
                        example="Example: If 90 out of 100 records have all required fields, Data Quality = 90%"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-[var(--text-secondary)]">Alert if quality &lt;</span>
                            <div className="flex items-center gap-2">
                                <input 
                                    type="number" 
                                    defaultValue="80"
                                    min="0"
                                    max="100"
                                    className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                />
                                <span className="text-sm font-medium">%</span>
                            </div>
                        </div>
                    </SettingItem>

                    {/* Duplicate Threshold */}
                    <SettingItem
                        label="Duplicate Threshold"
                        description="Alert when too many duplicate records are detected within a single run."
                        example="Example: 12% duplicates exceeds 5% threshold"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-[var(--text-secondary)]">Alert if duplicates &gt;</span>
                            <div className="flex items-center gap-2">
                                <input 
                                    type="number" 
                                    defaultValue="5"
                                    min="0"
                                    max="100"
                                    className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                />
                                <span className="text-sm font-medium">%</span>
                            </div>
                        </div>
                    </SettingItem>

                    {/* Technical Date Staleness */}
                    <SettingItem
                        label="Technical Date Staleness"
                        description="Alert when the 'last technical date' in destination hasn't updated."
                        example="Example: if technical date stuck at 2025-11-01 for 3+ days"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-[var(--text-secondary)]">Alert if no update for</span>
                            <input 
                                type="number" 
                                defaultValue="3"
                                className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            />
                            <select className="px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                                <option>days</option>
                                <option>hours</option>
                            </select>
                        </div>
                    </SettingItem>
                </div>
            </div>

            {/* Environment Configuration */}
            <div className="card">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border)]">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                        <Shield size={20} className="text-blue-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--text-main)]">Environment Configuration</h3>
                        <p className="text-xs text-[var(--text-secondary)]">Testing vs Production rules</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Testing Environment */}
                    <div className="space-y-4 p-4 rounded-xl bg-blue-50/30 border border-blue-100">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-700 text-xs font-bold">TESTING</div>
                        </div>
                        
                        <SettingItem
                            label="Run Frequency"
                            description="Shorter intervals help you catch issues quickly while configuring"
                            compact
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-[var(--text-secondary)]">Every</span>
                                <input 
                                    type="number" 
                                    defaultValue="2"
                                    className="w-16 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                />
                                <select className="px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                                    <option>hours</option>
                                    <option>minutes</option>
                                </select>
                            </div>
                        </SettingItem>

                        <SettingItem
                            label="Sample Review"
                            description="In Testing, you usually want to manually spot-check all or most records"
                            compact
                        >
                            <select className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                                <option>100% of records</option>
                                <option>50% of records</option>
                                <option>Custom</option>
                            </select>
                        </SettingItem>
                    </div>

                    {/* Production Environment */}
                    <div className="space-y-4 p-4 rounded-xl bg-green-50/30 border border-green-100">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="px-2.5 py-1 rounded-lg bg-green-100 text-green-700 text-xs font-bold">PRODUCTION</div>
                        </div>
                        
                        <SettingItem
                            label="Run Frequency"
                            description="Typical schedule for stable scrapers in production"
                            compact
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-[var(--text-secondary)]">Every</span>
                                <input 
                                    type="number" 
                                    defaultValue="6"
                                    className="w-16 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20"
                                />
                                <select className="px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20">
                                    <option>hours</option>
                                    <option>minutes</option>
                                </select>
                            </div>
                        </SettingItem>

                        <SettingItem
                            label="Sample Review"
                            description="Production usually runs lighter validation"
                            compact
                        >
                            <select className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20">
                                <option>10% of records</option>
                                <option>50% of records</option>
                                <option>100% of records</option>
                            </select>
                        </SettingItem>
                    </div>
                </div>
            </div>

            {/* Scraper Defaults */}
            <div className="card">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border)]">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                        <Database size={20} className="text-purple-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--text-main)]">Scraper Defaults</h3>
                        <p className="text-xs text-[var(--text-secondary)]">Default values for new scrapers</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <SettingItem
                        label="Default Environment"
                        description="New scrapers usually start in Testing"
                    >
                        <div className="flex gap-3">
                            <label className="flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-blue-200 bg-blue-50 cursor-pointer">
                                <input type="radio" name="env" defaultChecked className="accent-blue-600" />
                                <span className="text-sm font-medium">🧪 Testing</span>
                            </label>
                            <label className="flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-[var(--border)] bg-white cursor-pointer hover:border-green-200 hover:bg-green-50/30">
                                <input type="radio" name="env" className="accent-green-600" />
                                <span className="text-sm font-medium">✅ Production</span>
                            </label>
                        </div>
                    </SettingItem>

                    <SettingItem
                        label="Expected Records Per Run"
                        description="We use this range to detect volume anomalies"
                        example="Example: if a run inserts 20 records, that's far below the minimum (100)"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-[var(--text-secondary)]">Min:</span>
                            <input 
                                type="number" 
                                defaultValue="100"
                                className="w-24 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            />
                            <span className="text-sm text-[var(--text-secondary)]">Max:</span>
                            <input 
                                type="number" 
                                defaultValue="500"
                                className="w-24 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            />
                            <span className="text-sm text-[var(--text-secondary)]">records</span>
                        </div>
                    </SettingItem>

                    <SettingItem
                        label="Retention Policy"
                        description="How long to keep run logs and history"
                    >
                        <select className="px-4 py-2.5 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                            <option>30 days</option>
                            <option>90 days</option>
                            <option>1 year</option>
                        </select>
                    </SettingItem>
                </div>
            </div>

            {/* Notification Settings */}
            <div className="card">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border)]">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                        <Bell size={20} className="text-[var(--primary)]" />
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--text-main)]">Notifications</h3>
                        <p className="text-xs text-[var(--text-secondary)]">Control where and how often alerts are sent</p>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Slack Configuration */}
                    <div className="p-4 rounded-xl border border-[var(--border)] bg-slate-50">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-white border border-[var(--border)] flex items-center justify-center">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" fill="#E01E5A"/>
                                    </svg>
                                </div>
                                <div>
                                    <div className="font-medium text-[var(--text-main)]">Slack Integration</div>
                                    <div className="text-xs text-[var(--text-secondary)]">Send real-time alerts to your team</div>
                                </div>
                            </div>
                            <button className="btn btn-sm btn-outline">Configure</button>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <label className="text-xs font-medium text-[var(--text-secondary)] block mb-1.5">Channel Name</label>
                                <input 
                                    type="text"
                                    placeholder="#data-alerts"
                                    className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Email Configuration */}
                    <div className="p-4 rounded-xl border border-[var(--border)] bg-slate-50">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-white border border-[var(--border)] flex items-center justify-center">
                                    <Mail size={20} className="text-[var(--text-secondary)]" />
                                </div>
                                <div>
                                    <div className="font-medium text-[var(--text-main)]">Email Alerts</div>
                                    <div className="text-xs text-[var(--text-secondary)]">Receive incident notifications via email</div>
                                </div>
                            </div>
                            <button className="btn btn-sm btn-outline">Configure</button>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <label className="text-xs font-medium text-[var(--text-secondary)] block mb-1.5">Recipients</label>
                                <input 
                                    type="text"
                                    placeholder="engineering@example.com, alerts@example.com"
                                    className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Alert Frequency */}
                    <SettingItem
                        label="Alert Frequency"
                        description="Controls how noisy alerts are. You can be more aggressive in Testing, more summarized in Production"
                    >
                        <div className="flex flex-col gap-2">
                            <label className="flex items-center gap-3 p-3 rounded-lg border-2 border-[var(--primary)] bg-[var(--primary-light)] cursor-pointer">
                                <input type="radio" name="frequency" defaultChecked className="accent-[var(--primary)]" />
                                <div>
                                    <div className="text-sm font-medium">Immediate</div>
                                    <div className="text-xs text-[var(--text-secondary)]">Send each alert as soon as it happens</div>
                                </div>
                            </label>
                            <label className="flex items-center gap-3 p-3 rounded-lg border-2 border-[var(--border)] bg-white cursor-pointer hover:border-[var(--primary)]/30 hover:bg-[var(--primary-light)]/30">
                                <input type="radio" name="frequency" className="accent-[var(--primary)]" />
                                <div>
                                    <div className="text-sm font-medium">Hourly Digest</div>
                                    <div className="text-xs text-[var(--text-secondary)]">Group alerts from the last hour into a single email/message</div>
                                </div>
                            </label>
                            <label className="flex items-center gap-3 p-3 rounded-lg border-2 border-[var(--border)] bg-white cursor-pointer hover:border-[var(--primary)]/30 hover:bg-[var(--primary-light)]/30">
                                <input type="radio" name="frequency" className="accent-[var(--primary)]" />
                                <div>
                                    <div className="text-sm font-medium">Daily Summary</div>
                                    <div className="text-xs text-[var(--text-secondary)]">One summary per day with all incidents</div>
                                </div>
                            </label>
                        </div>
                    </SettingItem>
                </div>
            </div>
        </div>
    );
};

// Reusable Setting Item Component
const SettingItem = ({ label, description, example, children, compact = false }) => (
    <div className={compact ? "space-y-2" : "space-y-3"}>
        <div>
            <label className="text-sm font-semibold text-[var(--text-main)] block mb-1">{label}</label>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{description}</p>
            {example && (
                <div className="flex items-start gap-2 mt-2 p-2 rounded-lg bg-blue-50/50 border border-blue-100">
                    <Info size={14} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700">{example}</p>
                </div>
            )}
        </div>
        <div>{children}</div>
    </div>
);

export default Settings;