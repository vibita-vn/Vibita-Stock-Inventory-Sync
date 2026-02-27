
// import { json } from "@remix-run/node";
import { useState } from "react";
import { Form, Link, useLoaderData } from "@remix-run/react";
import dashboardStyles from "../styles/dashboard.css?url";

export const links = () => [{ rel: "stylesheet", href: dashboardStyles }];

export const loader = async ({ request }) => {
    return new Response(JSON.stringify({
        publicToken: "pk_live_51M0K8KAjCjTj5k5E",
        language: "English",
        timezone: "(GMT-05:00) Eastern Time (US & Canada)",
        settings: {
            quantityZeroAlert: 80,
            enableQuantityZeroCheck: true,
            removeProductAlert: 2,
            enableRemoveProductCheck: false,
        }
    }), { headers: { "Content-Type": "application/json" } });
};

export default function Account() {
    const { publicToken, language, timezone, settings } = useLoaderData();
    const [quantityZeroAlert, setQuantityZeroAlert] = useState(settings.quantityZeroAlert);
    const [removeProductAlert, setRemoveProductAlert] = useState(settings.removeProductAlert);

    return (
        <div className="db-page">
            <div className="db-header">
                <h1 className="db-header__title">Manage account</h1>
                <button className="db-btn-primary">Save</button>
            </div>

            {/* Public Token Section */}
            <div className="db-card-section">
                <div className="db-card-section__title">Public token</div>

                <div className="db-field">
                    <label className="db-label">Public Token</label>
                    <div className="db-input-group">
                        <input type="text" className="db-input" defaultValue="Notification" readOnly style={{ paddingRight: '40px' }} />
                        <button className="db-copy-btn">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="4.5" y="4.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                                <path d="M7 3.5H3.5V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                                <path d="M9 8.5H10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                                <path d="M10.5 7V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                                <circle cx="10.5" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.2" />
                            </svg>
                        </button>
                    </div>
                    <p className="db-helper">Use this public token to share your inventory with your buyers</p>
                </div>

                <div className="db-field" style={{ marginTop: "24px" }}>
                    <span className="db-label" style={{ fontWeight: 400, marginBottom: "12px", display: "block" }}>Apply filters certain products to be shared with buyers</span>
                    <button className="db-btn-secondary">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7 3V11M3 7H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Apply filter
                    </button>
                </div>
            </div>

            {/* Language and Timezone Section */}
            <div className="db-card-section">
                <div className="db-card-section__title">Language and time zone</div>

                <div className="db-field">
                    <label className="db-label">Preferred language</label>
                    <select className="db-input" defaultValue={language}>
                        <option>English</option>
                        <option>French</option>
                        <option>Spanish</option>
                    </select>
                </div>

                <div className="db-field">
                    <label className="db-label">Timezone</label>
                    <select className="db-input" defaultValue={timezone}>
                        <option>(GMT-05:00) Eastern Time (US & Canada)</option>
                        <option>(GMT+07:00) Bangkok, Hanoi, Jakarta</option>
                    </select>
                </div>
            </div>

            {/* Alert Setting Section */}
            <div className="db-card-section">
                <div className="db-card-section__title">Alert setting</div>

                <div className="db-status-row" style={{ gap: '24px' }}>

                    {/* Quantity zero alert card */}
                    <div className="db-status-card" style={{ background: '#f9fafb', border: '1px solid #f1f1f1', borderRadius: '12px', padding: '24px', flex: 1 }}>
                        <div className="db-field">
                            <label className="db-label">Quantity zero alert</label>
                            <div className="db-input-group">
                                <input
                                    type="number"
                                    className="db-input db-input--has-suffix"
                                    value={quantityZeroAlert}
                                    onChange={(e) => setQuantityZeroAlert(e.target.value)}
                                />
                                <span className="db-input-group__suffix">%</span>
                            </div>
                            <p className="db-helper" style={{ minHeight: '40px' }}>Halt process when <strong>{quantityZeroAlert}%</strong> of products quantity set to zero. Once the selected above is reached, the update stops and a warning message is displayed.</p>
                        </div>

                        <div className="db-switch-item" style={{ alignItems: 'flex-start' }}>
                            <label className="db-checkbox" style={{ marginTop: '2px', marginRight: '12px' }}>
                                <input type="checkbox" defaultChecked={settings.enableQuantityZeroCheck} />
                                <span className="db-checkbox-box">
                                    <svg viewBox="0 0 24 24" fill="none" className="db-checkbox-icon">
                                        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            </label>
                            <span className="db-switch-label" style={{ fontSize: '14px', lineHeight: '1.4', color: 'var(--mc-text-primary)', margin: 0 }}>
                                When enabled - Safety check ON - sync will stop if over <strong>{quantityZeroAlert}%</strong> of product quantities drop to zero
                            </span>
                        </div>
                    </div>

                    {/* Remove product alert card */}
                    <div className="db-status-card" style={{ background: '#f9fafb', border: '1px solid #f1f1f1', borderRadius: '12px', padding: '24px', flex: 1 }}>
                        <div className="db-field">
                            <label className="db-label">Remove product alert</label>

                            <div className="db-banner--warning">
                                <div className="db-banner__icon">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14z"></path>
                                        <path d="M8 11V7"></path>
                                        <path d="M8 4h.01"></path>
                                    </svg>
                                </div>
                                <div className="db-banner--content">
                                    <div className="db-banner--title">Lower threshold to prevent many products from being removed</div>
                                </div>
                            </div>

                            <div className="db-input-group">
                                <input
                                    type="number"
                                    className="db-input db-input--has-suffix"
                                    value={removeProductAlert}
                                    onChange={(e) => setRemoveProductAlert(e.target.value)}
                                />
                                <span className="db-input-group__suffix">%</span>
                            </div>
                            <p className="db-helper">Halt process when <strong>{removeProductAlert}%</strong> of products being removed. Once the threshold selected above is reached, removing products will stop and warning message is displayed.</p>
                        </div>

                        <div className="db-switch-item" style={{ alignItems: 'flex-start' }}>
                            <label className="db-checkbox" style={{ marginTop: '2px', marginRight: '12px' }}>
                                <input type="checkbox" defaultChecked={settings.enableRemoveProductCheck} />
                                <span className="db-checkbox-box">
                                    <svg viewBox="0 0 24 24" fill="none" className="db-checkbox-icon">
                                        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            </label>
                            <div style={{ flex: 1 }}>
                                <span className="db-switch-label" style={{ fontSize: '14px', lineHeight: '1.4', display: 'block', marginBottom: '4px', margin: 0, color: 'var(--mc-text-primary)' }}>
                                    Use highest quantity value when same SKU detected from multiple feeds.
                                </span>
                                <span style={{ fontSize: '13px', color: 'var(--mc-text-link)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    Contact support to enable this option <a href="#" style={{ color: 'var(--mc-text-link)', textDecoration: 'none' }}>Learn more</a>
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <circle cx="7" cy="7" r="5" />
                                        <path d="M7 9V7" strokeLinecap="round" />
                                        <circle cx="7" cy="5" r="0.5" fill="currentColor" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
