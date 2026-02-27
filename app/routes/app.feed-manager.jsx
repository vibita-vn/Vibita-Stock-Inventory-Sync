import { useNavigate } from "@remix-run/react";
import { useState } from "react";

export default function FeedManagerPage() {
    const navigate = useNavigate();

    return (
        <div style={styles.page}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.backRow}>
                    <div style={styles.backIcon} onClick={() => navigate(-1)}>
                        <ArrowLeftIcon />
                    </div>
                    <h5 style={styles.pageTitle}>Step 1: Feed Manager</h5>
                </div>

                {/* Stepper */}
                <div style={styles.stepperContainer}>
                    <div style={styles.stepActive}>
                        <div style={styles.stepIconContainer}>
                            <UploadIconSmall />
                        </div>
                        <span style={styles.stepTextActive}>Update</span>
                    </div>
                    <div style={styles.stepInactive}>
                        <span style={styles.stepTextInactive}>File-danh-sach-san-pham</span>
                    </div>
                </div>
            </div>

            {/* Main Content Card */}
            <div style={styles.cardContainer}>

                {/* Section 1: Connection Type */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <h6 style={styles.sectionTitle}>Connection Type to Upload File</h6>
                        <div style={styles.learnMoreRow}>
                            <a href="#" style={styles.link}>Learn more</a>
                            <QuestionCircleIcon />
                        </div>
                    </div>

                    <div style={styles.dropArea}>
                        <button style={styles.uploadButton}>
                            <UploadIconLarge />
                            <span style={styles.uploadButtonText}>Click/drop your feed file for manual upload</span>
                        </button>
                        <p style={styles.helperText}>
                            File can also uploaded in dashboard. If file is compressed (.zip or .gz), file format must be specified below.
                        </p>
                    </div>
                </div>

                {/* Section 2: File Setting */}
                <div style={styles.section}>
                    <div style={styles.sectionHeaderV}>
                        <h6 style={styles.sectionTitle}>File setting</h6>
                        <p style={styles.sectionSubtitle}>Customize with different file setting.</p>
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>File Format</label>
                        <div style={styles.selectInput}>
                            <span style={styles.selectValue}>Auto</span>
                            <ChevronDownIcon />
                        </div>
                    </div>

                    <div style={styles.checkboxRow}>
                        <p style={styles.checkboxHelper}>If file is compressed (.zip or .gz), file format must be specified</p>
                        <div style={styles.checkboxContainer}>
                            <div style={styles.checkbox}>
                                <CheckIcon />
                            </div>
                            <span style={styles.checkboxLabel}>Auto File Setting</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Buttons */}
            <div style={styles.footer}>
                <button style={styles.secondaryButton} onClick={() => navigate('/app/connection')}>
                    <SwapIcon />
                    Change connection
                </button>
                <button style={styles.primaryButton} onClick={() => navigate('/app/feed-mapping')}>
                    Next
                    <ArrowRightIcon />
                </button>
            </div>
        </div>
    );
}

/* ===== Icons ===== */
function ArrowLeftIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 15L7.5 10L12.5 5" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function UploadIconSmall() {
    return (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 8V2M6 2L3.5 4.5M6 2L8.5 4.5M2 10H10" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function QuestionCircleIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="7.5" stroke="#B5B5B5" strokeWidth="1.33" />
            <path d="M10 12.5V10C10 9.16667 11.25 9.16667 11.25 8.33333C11.25 7.5 10.625 7.08333 10 7.08333C9.375 7.08333 8.75 7.5 8.75 8.33333" stroke="#B5B5B5" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="14.1667" r="0.833333" fill="#B5B5B5" />
        </svg>
    );
}

function UploadIconLarge() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 10.6667V2.66669M8 2.66669L4.66667 6.00002M8 2.66669L11.3333 6.00002M2.66667 13.3334H13.3333" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function ChevronDownIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 7.5L10 12.5L15 7.5" stroke="#616161" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function CheckIcon() {
    return (
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.66667 6.66667L9 1.33333" stroke="white" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function SwapIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 8H12M4 8L6.66667 5.33333M4 8L6.66667 10.6667" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 4V12" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
        </svg>
    );
}

function ArrowRightIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7.5 15L12.5 10L7.5 5" stroke="white" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}


/* ===== Styles ===== */
const styles = {
    page: {
        backgroundColor: '#f3f3f3',
        minHeight: '100vh',
        padding: '80px',
        fontFamily: "'Inter', sans-serif",
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center', // Center content horizontally per design frame
        gap: 40,
    },
    header: {
        width: '100%',
        maxWidth: 1040,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    backRow: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        height: 32, // Matches visual height of header text area
    },
    backIcon: {
        display: 'none', // Figma design 21:315 shows "Step 1: Feed Manager" text but standard frame has icon. 
        // Wait, the design shows "Step 1: Feed Manager" as text. Let's look at the frame property.
        // It uses <Frame text="Step 1: Feed Manager" />. The Frame component HAS an ArrowLeft.
        // So yes, back icon is present.
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 600,
        color: '#303030',
        margin: 0,
        letterSpacing: '-0.2px',
        lineHeight: '32px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
    },
    stepperContainer: {
        border: '1px solid rgba(138,138,138,0.2)',
        borderRadius: 8,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'transparent',
    },
    stepActive: {
        backgroundColor: '#e6e6e6',
        borderRight: '1px solid rgba(138,138,138,0.2)',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: 6,
    },
    stepIconContainer: {
        width: 20,
        height: 20,
        borderRadius: 100,
        backgroundColor: '#d188f3',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepTextActive: {
        fontSize: 14,
        fontWeight: 400,
        color: '#303030',
        lineHeight: '20px',
    },
    stepInactive: {
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
    },
    stepTextInactive: {
        fontSize: 14,
        fontWeight: 400,
        color: '#303030',
        lineHeight: '20px',
    },
    cardContainer: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 32,
        boxShadow: '0px 0px 0px 0px rgba(0,0,0,0.06), 0px 0.5px 0.5px 0px rgba(0,0,0,0.04), 0px 1px 1px 0px rgba(0,0,0,0.03), 0px 2px 2px 0px rgba(0,0,0,0.02), 0px 3px 3px 0px rgba(0,0,0,0.02), 0px 5px 5px 0px rgba(0,0,0,0.03)', // Shadow
        width: '100%',
        maxWidth: 1040,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16, // gap varies per section but roughly 20px
    },
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    sectionHeaderV: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 700,
        color: '#303030',
        margin: 0,
        letterSpacing: '-0.2px',
        lineHeight: '20px',
    },
    sectionSubtitle: {
        fontSize: 13,
        fontWeight: 400,
        color: '#616161',
        margin: 0,
    },
    link: {
        fontSize: 13,
        color: '#005bd3', // s-text-link
        textDecoration: 'none',
        lineHeight: '20px',
    },
    learnMoreRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 9,
    },
    dropArea: {
        border: '0.66px dashed #8a8a8a',
        borderRadius: 8,
        padding: '32px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
    },
    uploadButton: {
        backgroundColor: '#ffffff',
        border: 'none',
        borderRadius: 8,
        padding: '6px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 2, // Icon gap
        cursor: 'pointer',
        boxShadow: 'inset 0px -1px 0px 0px #b5b5b5, inset 0px 0px 0px 1px rgba(0,0,0,0.1), inset 0px 0.5px 0px 1.5px white', // Button shadow
    },
    uploadButtonText: {
        fontSize: 14,
        fontWeight: 400,
        color: '#303030',
    },
    helperText: {
        fontSize: 14,
        fontWeight: 400,
        color: '#616161',
        textAlign: 'center',
        margin: 0,
        whiteSpace: 'pre-wrap',
        maxWidth: '100%',
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        marginBottom: 10,
    },
    label: {
        fontSize: 14,
        fontWeight: 400,
        color: '#303030',
    },
    selectInput: {
        backgroundColor: '#ffffff',
        border: '0.66px solid rgba(138, 138, 138, 0.4)',
        borderRadius: 8,
        height: 32,
        padding: '6px 4px 6px 12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    selectValue: {
        fontSize: 13,
        color: '#616161',
    },
    checkboxRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    checkboxHelper: {
        fontSize: 12,
        color: '#b5b5b5',
        margin: 0,
    },
    checkboxContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
    },
    checkbox: {
        width: 16,
        height: 16,
        backgroundColor: '#303030',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxLabel: {
        fontSize: 14,
        color: '#303030',
    },
    footer: {
        width: '100%',
        maxWidth: 1040,
        display: 'flex',
        justifyContent: 'flex-end', // Align right
        gap: 10,
    },
    secondaryButton: {
        backgroundColor: '#ffffff',
        borderRadius: 8,
        padding: '6px 12px',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        cursor: 'pointer',
        boxShadow: 'inset 0px -1px 0px 0px #b5b5b5, inset 0px 0px 0px 1px rgba(0,0,0,0.1), inset 0px 0.5px 0px 1.5px white',
        fontSize: 12,
        color: '#303030',
    },
    primaryButton: {
        background: 'linear-gradient(rgba(48, 48, 48, 0) 63.532%, rgba(255, 255, 255, 0.15) 100%), linear-gradient(90deg, rgb(48, 48, 48) 0%, rgb(48, 48, 48) 100%)',
        borderRadius: 8,
        padding: '6px 12px',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        cursor: 'pointer',
        boxShadow: 'inset 0px -1px 0px 1px rgba(0,0,0,0.8), inset 0px 0px 0px 1px #303030, inset 0px 0.5px 0px 1.5px rgba(255,255,255,0.25)',
        fontSize: 12,
        color: '#ffffff',
    },
};
