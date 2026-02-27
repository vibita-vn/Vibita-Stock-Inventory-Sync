
import { useState } from "react";
import { Link, useNavigate } from "@remix-run/react";
import dashboardStyles from "../styles/dashboard.css?url";

export const links = () => [{ rel: "stylesheet", href: dashboardStyles }];

// --- Icons ---

const CheckCircleIcon = ({ color = "#005bd3" }) => (
    <div style={{ width: 20, height: 20, flexShrink: 0 }}>
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fill={color} />
        </svg>
    </div>
);

const AlertCircleIcon = () => (
    <div style={{ width: 20, height: 20, flexShrink: 0 }}>
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" fill="#8a8a8a" />
        </svg>
    </div>
);

const InfoIcon = () => (
    <div style={{ width: 20, height: 20, flexShrink: 0 }}>
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" fill="#8a8a8a" />
        </svg>
    </div>
);

const HelpIcon = () => (
    <div style={{ width: 20, height: 20, flexShrink: 0 }}>
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7.994-4.887a3.001 3.001 0 013.337 4.545.75.75 0 00-.773.966l.325.975a.75.75 0 11-1.423.475l-.325-.975A2.25 2.25 0 0113.39 8.28a1.5 1.5 0 10-2.396-1.62.75.75 0 01-1.341-.673zM10.875 15a.875.875 0 11-1.75 0 .875.875 0 011.75 0z" fill="#8a8a8a" />
        </svg>
    </div>
);

const ArrowLeftIcon = () => (
    <div style={{ width: 20, height: 20, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.25 6H0.75" stroke="#303030" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 0.75L0.75 6L6 11.25" stroke="#303030" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

const ChevronDownIcon = () => (
    <div style={{ width: 20, height: 20, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L5 5L9 1" stroke="#5C5F62" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

const SelectIcon = () => (
    <div style={{ width: 20, height: 20, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 0L0 4H8L4 0Z" fill="#5C5F62" />
            <path d="M4 12L8 8H0L4 12Z" fill="#5C5F62" />
        </svg>
    </div>
);


const ChevronRightIcon = () => (
    <div style={{ width: 12, height: 12, flexShrink: 0 }}>
        <svg width="100%" height="100%" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 9L5 5L1 1" stroke="#303030" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

// --- Components ---

const Badge = ({ text, color, bg }) => (
    <div style={{
        display: "flex", alignItems: "center", padding: "2px 8px", borderRadius: "8px",
        backgroundColor: bg, color: color, fontSize: "12px", lineHeight: "16px", fontWeight: 400
    }}>
        {text}
    </div>
);

const UsageSelect = ({ label, value, subtext }) => (
    <div style={{ width: "100%", marginBottom: "4px" }}>
        <div style={{ fontSize: "13px", color: "#303030", marginBottom: "4px" }}>{label}</div>
        <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "6px 4px 6px 12px", background: "white", border: "0.66px solid #8a8a8a",
            borderRadius: "8px", marginBottom: "4px", height: "32px", boxSizing: "border-box"
        }}>
            <span style={{ fontSize: "13px", color: "#616161" }}>{value}</span>
            <SelectIcon />
        </div>
        <div style={{ fontSize: "12px", color: "#616161", lineHeight: "16px" }}>{subtext}</div>
    </div>
);

const FAQItem = ({ question }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 0", cursor: "pointer", borderBottom: "1px solid #e8e8e8" }}>
        <span style={{ fontSize: "18px", color: "#303030", letterSpacing: "-0.2px" }}>{question}</span>
        <ChevronRightIcon />
    </div>
);


export default function Pricing() {
    const navigate = useNavigate();
    const [cycle, setCycle] = useState("monthly");

    const styles = {
        container: {
            maxWidth: "1040px",
            margin: "0 auto",
            padding: "80px",
            fontFamily: "'Inter', sans-serif",
            backgroundColor: "#f3f3f3",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            gap: "40px",
            alignItems: "center"
        },
        headerRow: {
            width: "100%",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            // The design aligns "Subscription" to the start inside a flex-end container?
            // node-id="98:1738" is "justify-between", but parent "98:1737" is "items-end".
            // Actually looking at Frame text, "Subscription" is centered in Frame?
            // Re-reading text: Frame "Subscription" implies header.
        },
        pageTitle: {
            fontSize: "24px",
            fontWeight: 600,
            color: "#303030",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "0px"
        },
        currentPlanCard: {
            width: "100%",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px 0",
            boxShadow: "0px 1px 2px rgba(0,0,0,0.06), 0px 1px 3px rgba(0,0,0,0.1)"
        },
        cardHeader: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 30px",
            marginBottom: "20px" // Adjusted from design for visual gap
        },
        planTitleRow: {
            display: "flex",
            alignItems: "center",
            gap: "8px"
        },
        planName: {
            fontSize: "18px",
            fontWeight: 700,
            color: "#303030",
            letterSpacing: "-0.2px"
        },
        downgradeBtn: {
            padding: "6px 12px",
            backgroundColor: "white",
            border: "1px solid #d1d1d1", // Approximate border based on shadow
            borderRadius: "8px",
            fontSize: "12px",
            color: "#303030",
            cursor: "pointer",
            boxShadow: "inset 0px -1px 0px 0px #b5b5b5"
        },
        priceRow: {
            padding: "0 30px",
            display: "flex",
            alignItems: "flex-end",
            gap: "8px",
            marginBottom: "24px"
        },
        priceLarge: {
            fontSize: "50px",
            fontWeight: 700,
            color: "#303030",
            lineHeight: "40px",
            letterSpacing: "-0.3px"
        },
        priceSub: {
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            justifyContent: "flex-end"
        },
        limitsRow: {
            padding: "0 30px",
            display: "flex",
            gap: "24px",
            marginBottom: "0" // Grid layout handles spacing?
        },
        limitCol: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            borderRight: "1px solid #ccc",
            alignItems: "flex-start"
        },
        limitLabel: {
            fontSize: "14px",
            color: "#303030",
            display: "flex",
            alignItems: "center",
            gap: "12px"
        },
        limitValue: {
            fontSize: "14px",
            fontWeight: 700,
            color: "#303030"
        },
        billingToggle: {
            display: "flex",
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0px 1px 2px rgba(0,0,0,0.06)",
            overflow: "hidden",
            height: "36px",
            marginBottom: "20px"
        },
        toggleBtn: {
            padding: "0 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: 700,
            color: "#303030",
            border: "none",
            background: "transparent"
        },
        toggleBtnActive: {
            backgroundColor: "#eaf4ff",
            gap: "10px"
        },
        plansGrid: {
            display: "flex",
            gap: "20px",
            width: "100%",
            alignItems: "flex-start"
        },
        planCard: {
            flex: 1,
            backgroundColor: "#f7f7f7",
            border: "1px solid #ccc",
            borderRadius: "12px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            position: "relative"
        },
        planCardWhite: {
            backgroundColor: "white",
            boxShadow: "0px 5px 10px rgba(0,0,0,0.15)"
        },
        planCardTitle: {
            fontSize: "20px",
            fontWeight: 600,
            color: "#303030",
            letterSpacing: "0.2px"
        },
        planCardPrice: {
            fontSize: "30px",
            fontWeight: 700,
            color: "#303030",
            lineHeight: "40px",
            letterSpacing: "-0.3px",
            display: "flex",
            alignItems: "flex-end",
            gap: "4px"
        },
        totalRow: {
            display: "flex",
            alignItems: "center",
            gap: "12px",
            justifyContent: "flex-end", // Layout seems to align end?
            fontSize: "14px",
            color: "#303030",
            width: "100%"
        },
        actionBtn: {
            width: "100%",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "8px",
            background: "#303030",
            color: "white",
            fontSize: "12px",
            fontWeight: 400,
            border: "none",
            cursor: "pointer",
            boxShadow: "inset 0px -1px 0px 1px rgba(0,0,0,0.8), inset 0px 0.5px 0px 1.5px rgba(255,255,255,0.25)"
        },
        divider: {
            width: "100%",
            height: "1px",
            backgroundColor: "#e0e0e0",
            position: "relative"
        },
        featuresList: {
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            width: "100%"
        },
        featureItem: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            lineHeight: "1.5"
        },
        faqSection: {
            width: "100%",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px",
            display: "flex",
            flexDirection: "column",
            gap: "0px" // handled by borders/padding
        },
        faqTitle: {
            fontSize: "21px",
            fontWeight: 700,
            color: "#303030",
            textTransform: "uppercase",
            marginBottom: "32px"
        }
    };

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={{ width: "100%", display: "flex", justifyContent: "flex-start" }}>
                <div style={styles.pageTitle} onClick={() => navigate(-1)} role="button">
                    <ArrowLeftIcon />
                    Subscription
                </div>
            </div>

            {/* Current Plan Card (Trial) */}
            <div style={styles.currentPlanCard}>
                <div style={styles.cardHeader}>
                    <div style={styles.planTitleRow}>
                        <span style={styles.planName}>Trial (monthly)</span>
                        <Badge text="Current plan" bg="rgba(0,0,0,0.06)" color="#616161" />
                        <Badge text="Active" bg="#cdfed4" color="#014b40" />
                    </div>
                    <button style={styles.downgradeBtn}>Downgrade to Free</button>
                </div>

                <div style={styles.priceRow}>
                    <span style={styles.priceLarge}>$0</span>
                    <div style={styles.priceSub}>
                        <span style={{ fontSize: "13px" }}>per month</span>
                        <Badge text="8 day(s) left" bg="#ffd6a4" color="#5e4200" />
                    </div>
                </div>

                <div style={styles.limitsRow}>
                    <div style={styles.limitCol}>
                        <div style={styles.limitLabel}>
                            Feed Limit <AlertCircleIcon />
                        </div>
                        <div style={styles.limitValue}>2 of 3 user</div>
                    </div>
                    <div style={styles.limitCol}>
                        <div style={styles.limitLabel}>
                            Total products <AlertCircleIcon />
                        </div>
                        <div style={styles.limitValue}>0 products of 10.000 (max)</div>
                    </div>
                    <div style={{ ...styles.limitCol, borderRight: "none" }}>
                        <div style={styles.limitLabel}>
                            Minimum frequency sync <AlertCircleIcon />
                        </div>
                        <div style={styles.limitValue}>Every 24 hours</div>
                    </div>
                </div>
            </div>

            {/* Toggle */}
            <div style={styles.billingToggle}>
                <button
                    style={{ ...styles.toggleBtn, ...(cycle === "monthly" ? {} : {}) }}
                    onClick={() => setCycle("monthly")}
                >
                    Bill monthly
                </button>
                <div style={{ ...styles.toggleBtn, ...styles.toggleBtnActive }}>
                    <span>Bill annually</span>
                    <Badge text="1 month off" bg="#d5ebff" color="#003a5a" />
                </div>
            </div>

            {/* Three Cards Grid */}
            <div style={styles.plansGrid}>

                {/* Starter Plan */}
                <div style={styles.planCard}>
                    <div style={styles.planCardTitle}>Starter plan</div>
                    <div style={styles.planCardPrice}>
                        $6.42
                        <span style={{ fontSize: "14px", fontWeight: 400, color: "black", paddingBottom: "6px" }}>per monthly</span>
                    </div>

                    <div style={{ width: "100%" }}>
                        <UsageSelect label="Usage" value="3 (1500 products)" subtext="$5 per additional feed" />
                    </div>

                    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-end" }}>
                        <div style={styles.totalRow}>
                            <span>Total: </span>
                            <span style={{ fontWeight: 700 }}>$9.17/monthly</span>
                        </div>
                        <button style={styles.actionBtn}>Switch to expert</button>
                    </div>

                    <div style={styles.divider}></div>

                    <div style={styles.featuresList}>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#005bd3" />
                            <span style={{ color: "#005bd3" }}>Free 500 in credits</span>
                            <HelpIcon />
                        </div>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#4A4A4A" />
                            <span>Automate (Every 24 hours)</span>
                        </div>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#4A4A4A" />
                            <span>Support</span>
                        </div>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#4A4A4A" />
                            <span>Free 2 feeds for Bulk product edit</span>
                            <InfoIcon />
                        </div>
                    </div>
                </div>

                {/* Expert Plan */}
                <div style={{ ...styles.planCard, ...styles.planCardWhite }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                        <div style={styles.planCardTitle}>Expert plan</div>
                        <Badge text="Most popular" bg="#91d0ff" color="#002133" />
                    </div>

                    <div style={styles.planCardPrice}>
                        $9.17
                        <span style={{ fontSize: "14px", fontWeight: 400, color: "black", paddingBottom: "6px" }}>per monthly</span>
                    </div>

                    <div style={{ width: "100%" }}>
                        <UsageSelect label="Usage" value="3 (1500 products)" subtext="$7 per additional feed" />
                        <div style={{ height: "16px" }}></div>
                        <UsageSelect label="Total products" value="10,000" subtext="$2 per additional 5,000 products" />
                        <div style={{ height: "16px" }}></div>
                        <UsageSelect label="Minimum sync frequency" value="Every 12 hours" subtext="$1 per additional faster schedule" />
                    </div>

                    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-end" }}>
                        <div style={styles.totalRow}>
                            <span>Total: </span>
                            <span style={{ fontWeight: 700 }}>$9.17/monthly</span>
                        </div>
                        <button style={styles.actionBtn}>Switch to expert</button>
                    </div>

                    <div style={styles.divider}></div>

                    <div style={styles.featuresList}>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#005bd3" />
                            <span style={{ color: "#005bd3" }}>Free 5,000 in credits</span>
                            <HelpIcon />
                        </div>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#005bd3" />
                            <span style={{ color: "#005bd3" }}>Metafield, Advanced pricing rules</span>
                            <HelpIcon />
                        </div>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#4A4A4A" />
                            <span>Priority Support</span>
                        </div>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#4A4A4A" />
                            <span>Free 5 feeds for Bulk product edit</span>
                            <InfoIcon />
                        </div>
                    </div>
                </div>

                {/* Enterprise Plan */}
                <div style={styles.planCard}>
                    <div style={styles.planCardTitle}>Enterprise</div>

                    <div style={{ height: "30px" }}></div> {/* Spacer to align with others if needed, though grid items stretch */}

                    <div style={{ width: "100%", marginTop: "auto", display: "flex", flexDirection: "column", gap: "8px" }}>
                        {/* Spacer to push button down */}
                        <div style={{ height: "180px" }}></div>
                        <button style={styles.actionBtn}>Contact for Sale</button>
                    </div>

                    <div style={styles.divider}></div>

                    <div style={styles.featuresList}>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#4A4A4A" />
                            <span>Custom API integration & setup</span>
                        </div>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#4A4A4A" />
                            <span>Full-stack ERP sync tailored for enterprise merchants</span>
                        </div>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#4A4A4A" />
                            <span>Critical data synced every 10mins</span>
                        </div>
                        <div style={styles.featureItem}>
                            <CheckCircleIcon color="#4A4A4A" />
                            <span>Access all features</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* FAQ */}
            <div style={styles.faqSection}>
                <div style={styles.faqTitle}>Frequently Asked Questions</div>
                <FAQItem question="How do I know which monthly subscription is suitable for my store?" />
                <FAQItem question="How do I switch to a different plan?" />
                <FAQItem question="How do I pause / suspend / terminate / cancel for later usage?" />
                <FAQItem question="What happens if I hit my feed limit or store size?" />
                <FAQItem question="If I upgrade my plan in the middle of the month, will I be double charged?" />
            </div>
        </div>
    );
}
