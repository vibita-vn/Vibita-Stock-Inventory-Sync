
// import { json } from "@remix-run/node";
import { Link, useLoaderData, useNavigate } from "@remix-run/react";
import dashboardStyles from "../styles/dashboard.css?url";

export const links = () => [{ rel: "stylesheet", href: dashboardStyles }];

export const loader = async ({ request }) => {
    return new Response(JSON.stringify({
        plan: {
            name: "Trial",
            status: "8 days left",
            feedLimit: "1 / 3 (max)",
            productLimit: "9 / 10,000 (max)",
            minFrequency: "Every 24 hours"
        },
        credits: 0
    }), { headers: { "Content-Type": "application/json" } });
};

// Icons (100% fidelity from Figma)
// Icons (100% fidelity from Figma)
const CheckIcon = () => (
    <div className="db-icon-layered">
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="#4A4A4A" />
        </svg>
    </div>
);

const XIcon = () => (
    <div className="db-icon-layered">
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" fill="#4A4A4A" />
        </svg>
    </div>
);

const UploadIcon = () => (
    <div className="db-icon-layered">
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M5.5 17a4.5 4.5 0 01-1.44-8.765 4.5 4.5 0 018.302-3.046 3.5 3.5 0 014.504 4.272A4 4 0 0115 17H5.5zm3.75-2.75a.75.75 0 001.5 0V9.66l1.95 2.1a.75.75 0 101.1-1.02l-3.25-3.5a.75.75 0 00-1.1 0l-3.25 3.5a.75.75 0 101.1 1.02l1.95-2.1v4.59z" clipRule="evenodd" fill="#5C0C81" />
        </svg>
    </div>
);

const ExportIcon = () => (
    <div className="db-icon-layered">
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M5.5 17a4.5 4.5 0 01-1.44-8.765 4.5 4.5 0 018.302-3.046 3.5 3.5 0 014.504 4.272A4 4 0 0115 17H5.5zm3.75-2.75a.75.75 0 001.5 0V9.66l1.95 2.1a.75.75 0 101.1-1.02l-3.25-3.5a.75.75 0 00-1.1 0l-3.25 3.5a.75.75 0 101.1 1.02l1.95-2.1v4.59z" clipRule="evenodd" fill="#0A6177" />
        </svg>
    </div>
);

const EditIcon = () => (
    <div className="db-icon-layered">
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z" fill="#706910" />
            <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0010 3H4.75A2.75 2.75 0 002 5.75v9.5A2.75 2.75 0 004.75 18h9.5A2.75 2.75 0 0017 15.25V10a.75.75 0 00-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5z" fill="#706910" />
        </svg>
    </div>
);

export default function Billing() {
    const { plan, credits } = useLoaderData();

    const navigate = useNavigate();

    return (
        <div className="db-page">
            <h1 className="db-header__title" style={{ marginBottom: "24px" }}>Billing</h1>

            <div className="db-card-section">
                <div className="db-header" style={{ marginBottom: "20px" }}>
                    <div className="db-card-section__title" style={{ marginBottom: 0 }}>Monthly plan – continuous sync</div>
                </div>

                <div className="db-gray-box" style={{ marginBottom: "20px" }}>
                    <div style={{ display: "flex", gap: "80px" }}>
                        <span className="db-info-label" style={{ fontWeight: 400 }}>Current plan</span>
                        <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                            <span style={{ fontSize: "14px", fontWeight: 700, lineHeight: "1.2" }}>{plan.name}</span>
                            <span style={{ fontSize: "14px", color: "var(--mc-text-primary)" }}>({plan.status})</span>
                        </div>
                    </div>
                    <button
                        className="db-btn-secondary"
                        style={{ height: "28px", fontSize: "12px", padding: "6px 12px", background: "#303030", color: "white", border: "none" }}
                        onClick={() => navigate("/app/pricing")}
                    >
                        Manage plan
                    </button>
                </div>

                <div className="db-info-row" style={{ marginBottom: "20px" }}>
                    <div className="db-info-label">Plan limits</div>
                    <div className="db-limit-stack">
                        <div className="db-limit-item">
                            <div className="db-limit-main"><span style={{ fontWeight: 400 }}>Feed limit:</span> {plan.feedLimit}</div>
                            <div className="db-limit-sub">Total number of update / export feeds</div>
                        </div>
                        <div className="db-limit-item">
                            <div className="db-limit-main"><span style={{ fontWeight: 400 }}>Total products:</span> {plan.productLimit}</div>
                            <div className="db-limit-sub">Total products scanned, filter reduce count</div>
                        </div>
                        <div className="db-limit-item">
                            <div className="db-limit-main"><span style={{ fontWeight: 400 }}>Minimum frequency sync:</span> {plan.minFrequency}</div>
                            <div className="db-limit-sub">Sets the minimum sync interval per feed</div>
                        </div>
                    </div>
                </div>

                <div className="db-info-row">
                    <div className="db-info-label">Included</div>
                    <div className="db-included-stack">
                        <div className="db-included-item">
                            <CheckIcon />
                            <div className="db-feature-pill">
                                <div className="db-icon-circle" style={{ background: "#d188f3" }}>
                                    <UploadIcon />
                                </div>
                                <span className="db-check-text db-check-text--bold">Update</span>
                            </div>
                        </div>
                        <div className="db-included-item">
                            <CheckIcon />
                            <div className="db-feature-pill">
                                <div className="db-icon-circle" style={{ background: "#b7ecf9" }}>
                                    <ExportIcon />
                                </div>
                                <span className="db-check-text db-check-text--bold">Export</span>
                            </div>
                        </div>
                        <div className="db-included-item db-included-item--align-start">
                            <CheckIcon />
                            <span className="db-check-text">Monthly plan for continous access to update/export/remove. No extra credits needed</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="db-card-section">
                <div className="db-header" style={{ marginBottom: "20px" }}>
                    <div className="db-card-section__title" style={{ marginBottom: 0 }}>Pay as you add products</div>
                </div>

                <div className="db-gray-box" style={{ marginBottom: "20px" }}>
                    <div style={{ display: "flex", gap: "80px" }}>
                        <span className="db-info-label" style={{ fontWeight: 400 }}>Credit(s)</span>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <span style={{ fontSize: "14px", fontWeight: 700 }}>{credits}</span>
                        </div>
                    </div>
                    <button
                        className="db-btn-secondary"
                        style={{ height: "28px", fontSize: "12px", padding: "6px 12px", background: "#c70a24", color: "white", border: "none" }}
                        onClick={() => navigate("/app/credits")}
                    >
                        Buy credits(s)
                    </button>
                </div>

                <div className="db-info-row">
                    <div className="db-info-label">Included</div>
                    <div className="db-included-stack">
                        <div className="db-included-item">
                            <CheckIcon />
                            <div className="db-feature-pill">
                                <div className="db-icon-circle" style={{ background: "#f4efa8" }}>
                                    <EditIcon />
                                </div>
                                <span className="db-check-text db-check-text--bold">Add</span>
                            </div>
                        </div>
                        <div className="db-included-item">
                            <CheckIcon />
                            <span className="db-check-text">Purchase anytime to add new products</span>
                        </div>
                        <div className="db-included-item">
                            <XIcon />
                            <span className="db-check-text">Not used for update/export/remove</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
