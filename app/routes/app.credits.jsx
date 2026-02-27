
import { useState } from "react";
import { useNavigate } from "@remix-run/react";
import dashboardStyles from "../styles/dashboard.css?url";

export const links = () => [{ rel: "stylesheet", href: dashboardStyles }];

// --- Icons ---

const ArrowLeftIcon = () => (
    <div style={{ width: 20, height: 20, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.25 6H0.75" stroke="#303030" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 0.75L0.75 6L6 11.25" stroke="#303030" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

const CheckCircleIcon = () => (
    <div style={{ width: 20, height: 20, flexShrink: 0 }}>
        <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fill="#005bd3" />
        </svg>
    </div>
);


const Credits = () => {
    const navigate = useNavigate();
    const [volume, setVolume] = useState("Large"); // Default to Large based on design
    const [sliderValue, setSliderValue] = useState(200);

    // Mock logic for pricing
    const pricePerCredit = 1;
    const total = sliderValue * pricePerCredit;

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
            alignItems: "center"
        },
        headerRow: {
            width: "100%",
            marginBottom: "40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
        },
        pageTitle: {
            fontSize: "24px",
            fontWeight: 600,
            color: "#303030",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer"
        },
        contentWrapper: {
            display: "flex",
            gap: "32px",
            width: "100%",
            alignItems: "flex-start",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0px 1px 2px rgba(0,0,0,0.06), 0px 1px 3px rgba(0,0,0,0.1)"
        },
        leftCol: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "32px"
        },
        rightCol: {
            width: "385px",
            flexShrink: 0
        },
        sectionTitle: {
            fontSize: "18px",
            fontWeight: 700,
            color: "#303030",
            marginBottom: "8px"
        },
        sectionSub: {
            fontSize: "13px",
            color: "#616161"
        },
        tabsContainer: {
            display: "flex",
            backgroundColor: "#f3f3f3",
            borderRadius: "12px",
            padding: "2px",
            height: "36px",
            width: "fit-content"
        },
        tab: {
            padding: "0 30px",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "13px",
            fontWeight: 700,
            color: "#303030",
            cursor: "pointer",
            borderRadius: "10px",
            background: "transparent",
            border: "none"
        },
        activeTab: {
            backgroundColor: "rgba(138,138,138,0.3)", // Based on design dump
        },
        sliderContainer: {
            position: "relative",
            width: "100%",
            height: "60px",
            display: "flex",
            alignItems: "center",
            marginTop: "20px"
        },
        sliderTrack: {
            width: "100%",
            height: "1px",
            backgroundColor: "#e0e0e0",
            position: "relative"
        },
        sliderThumb: {
            position: "absolute",
            width: "8px",
            height: "8px",
            backgroundColor: "#303030", // Ellipse color assumption
            borderRadius: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            cursor: "pointer",
            left: "40%" // Mock position for "200"
        },
        tooltip: {
            position: "absolute",
            top: "-40px",
            left: "40%",
            transform: "translateX(-50%)",
            backgroundColor: "#005bd3",
            color: "white",
            padding: "4px 8px",
            borderRadius: "4px",
            fontSize: "13px",
            fontWeight: 700,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
        },
        tooltipArrow: {
            width: "0",
            height: "0",
            borderLeft: "5px solid transparent",
            borderRight: "5px solid transparent",
            borderTop: "5px solid #005bd3",
            marginTop: "-1px"
        },
        currentBalance: {
            marginTop: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            paddingLeft: "13px"
        },
        summaryCard: {
            backgroundColor: "#f3f3f3",
            borderRadius: "12px",
            padding: "30px",
            display: "flex",
            flexDirection: "column",
            gap: "30px"
        },
        summaryWhiteBox: {
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px"
        },
        row: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "13px",
            color: "#303030"
        },
        btnPrimary: {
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
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerRow}>
                <div style={styles.pageTitle} onClick={() => navigate(-1)} role="button">
                    <ArrowLeftIcon />
                    Subscription
                </div>
            </div>

            <div style={styles.contentWrapper}>
                {/* Left Column */}
                <div style={styles.leftCol}>
                    <div>
                        <div style={styles.sectionTitle}>Buy credits</div>
                        <div style={styles.sectionSub}>Manage your usage limit by dragging the slider</div>
                    </div>

                    <div>
                        <div style={{ fontSize: "14px", fontWeight: 700, marginBottom: "16px", color: "#303030" }}>Credits</div>
                        <div style={styles.tabsContainer}>
                            <button
                                style={{ ...styles.tab, ...(volume === "Small" ? styles.activeTab : {}) }}
                                onClick={() => setVolume("Small")}
                            >
                                Small Volume
                            </button>
                            <button
                                style={{ ...styles.tab, ...(volume === "Large" ? styles.activeTab : {}) }}
                                onClick={() => setVolume("Large")}
                            >
                                Large Volume
                            </button>
                            <button
                                style={{ ...styles.tab, ...(volume === "Special" ? styles.activeTab : {}) }}
                                onClick={() => setVolume("Special")}
                            >
                                Special Volume
                            </button>
                        </div>
                    </div>

                    {/* Slider Section */}
                    <div>
                        <div style={styles.sliderContainer}>
                            <div style={styles.sliderTrack}></div>
                            <div style={styles.sliderThumb}></div>
                            {/* Tooltip */}
                            <div style={styles.tooltip}>
                                {sliderValue}
                            </div>
                        </div>
                        <div style={styles.currentBalance}>
                            <div style={{ fontSize: "13px", fontWeight: 700, color: "black" }}>Currently you have 0 Credit(s)</div>
                            <div style={{ fontSize: "12px", color: "#616161" }}>Credits can be used to add products to store. Do not expire and remain after app is reinstalled</div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Summary */}
                <div style={styles.rightCol}>
                    <div style={styles.summaryCard}>
                        <div style={{ fontSize: "18px", fontWeight: 700, color: "#303030" }}>Your Plan</div>

                        <div style={styles.summaryWhiteBox}>
                            <div style={styles.row}>
                                <span>Credit(s)</span>
                                <span style={{ fontWeight: 700 }}>{sliderValue}</span>
                            </div>
                            <div style={styles.row}>
                                <span>Support</span>
                                <CheckCircleIcon />
                            </div>
                        </div>

                        <div style={styles.summaryWhiteBox}>
                            <div style={styles.row}>
                                <span>Total</span>
                                <span style={{ fontWeight: 700, fontSize: "14px" }}>${total}</span>
                            </div>
                            <button style={styles.btnPrimary}>Confirm and Buy</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Credits;
