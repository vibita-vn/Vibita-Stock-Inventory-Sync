
import { useNavigate } from "@remix-run/react";
import { useState } from "react";

export default function FeedFilterPage() {
    const navigate = useNavigate();

    return (
        <div style={styles.page}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.backRow}>
                    <div style={styles.backIcon} onClick={() => navigate(-1)}>
                        <ArrowLeftIcon />
                    </div>
                    <h5 style={styles.pageTitle}>Step 3: Filter (optional)</h5>
                </div>

                {/* Stepper */}
                <div style={styles.stepperContainer}>
                    <div style={styles.stepCompleted}>
                        <div style={styles.stepIconContainerCompleted}>
                            <CheckIconSmall />
                        </div>
                        <span style={styles.stepTextCompleted}>Update</span>
                    </div>
                    <div style={styles.stepActive}>
                        <span style={styles.stepTextActive}>File-danh-sach-san-pham</span>
                    </div>
                </div>
            </div>

            {/* Main Content Card */}
            <div style={styles.cardContainer}>

                {/* Section 1: Store product filter */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <div style={styles.sectionHeaderV}>
                            <h6 style={styles.sectionTitle}>Store product filter</h6>
                            <p style={styles.sectionSubtitle}>To filter store products</p>
                        </div>
                        <div style={styles.learnMoreRow}>
                            <a href="#" style={styles.link}>Learn more</a>
                            <QuestionCircleIcon />
                        </div>
                    </div>

                    {/* Info Box */}
                    <div style={styles.infoBox}>
                        <p style={{ margin: 0 }}><strong>17 / 17 product(s) scanned</strong></p>
                        <p style={{ margin: 0 }}>Note: Estimates don't apply to SKU, quantity, collection and barcode</p>
                    </div>

                    <div style={styles.titleRow}>
                        <h6 style={styles.filterTitle}>Filter</h6>
                    </div>

                    {/* Filter Container */}
                    <div style={styles.filterContainer}>
                        {/* Row 1 */}
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <label style={styles.label}>Store field name</label>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Published</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={{ width: 109 }}>
                                <label style={styles.label}>Condition</label>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Equal to</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={{ flex: 1 }}>
                                <label style={styles.label}>Value</label>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Any</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={styles.iconButton}>
                                <TrashIcon />
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <label style={styles.label}>Store field name</label>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Barcode</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={{ width: 292 }}>
                                <label style={styles.label}>Matches Value</label>
                                <div style={styles.inputGroup}>
                                    <MaximizeIcon />
                                </div>
                            </div>
                            <div style={{ width: 292 }}>
                                <label style={styles.label}>Doesn't Matches Value</label>
                                <div style={styles.inputGroup}>
                                    <MaximizeIcon />
                                </div>
                            </div>
                            <div style={styles.iconButton}>
                                <TrashIcon />
                            </div>
                        </div>

                        <button style={styles.addFilterButton}>
                            <PlusIconSmall />
                            <span style={styles.addFilterText}>Add Filter</span>
                        </button>
                    </div>

                    {/* Checkboxes */}
                    <div style={styles.checkboxGroup}>
                        <div style={styles.checkboxRow}>
                            <div style={styles.checkbox} />
                            <span style={styles.checkboxLabel}>Only include variants with "Track Quantity". <a href="#" style={styles.link}>More info</a></span>
                        </div>
                        <div style={styles.checkboxRow}>
                            <div style={styles.checkbox} />
                            <span style={styles.checkboxLabel}>Only include variants where Available Quantity &gt; 0</span>
                        </div>
                        <div style={styles.checkboxRow}>
                            <div style={styles.checkbox} />
                            <span style={styles.checkboxLabel}>Only include variants where Available Quantity &lt;= 0</span>
                        </div>
                    </div>
                </div>

                <div style={styles.divider} />

                {/* Section 2: Incoming feed */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <div style={styles.sectionHeaderV}>
                            <h6 style={styles.sectionTitle}>Incoming feed</h6>
                            <p style={styles.sectionSubtitle}>To filter feed file products</p>
                        </div>
                        <div style={styles.learnMoreRow}>
                            <a href="#" style={styles.link}>Learn more</a>
                            <QuestionCircleIcon />
                        </div>
                    </div>

                    {/* Filter Container */}
                    <div style={styles.filterContainer}>
                        {/* Row 1 */}
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <label style={styles.label}>Feel column name</label>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Published</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={{ width: 109 }}>
                                <label style={styles.label}>Condition</label>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Equal to</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={{ flex: 1 }}>
                                <label style={styles.label}>Value</label>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Any</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={styles.iconButton}>
                                <TrashIcon />
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Footer Buttons */}
            <div style={styles.footer}>
                <button style={styles.secondaryButton} onClick={() => navigate('/app/feed-mapping')}>
                    <ArrowLeftIconSmall />
                    Back
                </button>
                <button style={styles.primaryButton} onClick={() => navigate('/app/feed-settings')}>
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

function ArrowLeftIconSmall() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 13.3333L4.66667 7.99999L10 2.66666" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function CheckIconSmall() {
    return (
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.66667 6.66667L9 1.33333" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function SelectArrowsIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 8L10 5L7 8" stroke="#616161" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 12L10 15L7 12" stroke="#616161" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function MaximizeIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ opacity: 0.5 }}>
            <path d="M10 5L15 5L15 10" stroke="#8A8A8A" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 15L5 15L5 10" stroke="#8A8A8A" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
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

function PlusIconSmall() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 4V12M4 8H12" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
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

function TrashIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 4.16669H7.5M8.75 4.16669V2.50002H11.25V4.16669M4.16667 4.16669H15.8333M14.1667 4.16669V15.8334H5.83333V4.16669" stroke="#616161" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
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
        alignItems: 'center',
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
        alignItems: 'center',
        gap: 8,
    },
    backIcon: {
        cursor: 'pointer',
        width: 20,
        height: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 600,
        color: '#303030',
        margin: 0,
        letterSpacing: '-0.2px',
        lineHeight: '32px',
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
    stepCompleted: {
        backgroundColor: '#e6e6e6',
        borderRight: '1px solid rgba(138,138,138,0.2)',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: 4,
    },
    stepIconContainerCompleted: {
        width: 24,
        height: 24,
        borderRadius: 100,
        backgroundColor: '#d188f3',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepTextCompleted: {
        fontSize: 14,
        fontWeight: 400,
        color: '#303030',
        lineHeight: '20px',
    },
    stepActive: {
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: 4,
    },
    stepTextActive: {
        fontSize: 14,
        fontWeight: 400,
        color: '#303030',
        lineHeight: '20px',
    },
    cardContainer: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: '32px 0',
        boxShadow: '0px 0px 0px 0px rgba(0,0,0,0.06), 0px 0.5px 0.5px 0px rgba(0,0,0,0.04), 0px 1px 1px 0px rgba(0,0,0,0.03), 0px 2px 2px 0px rgba(0,0,0,0.02), 0px 3px 3px 0px rgba(0,0,0,0.02), 0px 5px 5px 0px rgba(0,0,0,0.03)',
        width: '100%',
        maxWidth: 1040,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        padding: '0 30px',
    },
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    sectionHeaderV: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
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
        color: '#005bd3',
        textDecoration: 'none',
        lineHeight: '20px',
    },
    learnMoreRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
    },
    infoBox: {
        backgroundColor: '#f3f3f3',
        borderRadius: 8,
        padding: '12px 14px',
        fontSize: 13,
        color: '#616161',
        lineHeight: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
    },
    titleRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    filterTitle: {
        fontSize: 14,
        fontWeight: 700,
        color: '#303030',
        margin: 0,
        lineHeight: '20px',
    },
    filterContainer: {
        border: '1px dashed #ccc',
        borderRadius: 12,
        padding: 30,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
    },
    row: {
        display: 'flex',
        gap: 16,
        alignItems: 'flex-end',
        width: '100%',
    },
    label: {
        fontSize: 13,
        fontWeight: 400,
        color: '#303030',
        marginBottom: 4,
        display: 'block',
        lineHeight: '20px',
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
        width: '100%',
        boxSizing: 'border-box',
    },
    inputValue: {
        fontSize: 13,
        color: '#616161',
        fontWeight: 700,
    },
    inputGroup: {
        backgroundColor: '#ffffff',
        border: '0.66px solid #8a8a8a',
        borderRadius: 8,
        height: 32,
        padding: '6px 12px',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '100%',
        boxSizing: 'border-box',
    },
    iconButton: {
        padding: 6,
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: 'inset 0px -1px 0px 0px #b5b5b5, inset 0px 0px 0px 1px rgba(0,0,0,0.1), inset 0px 0.5px 0px 1.5px white',
    },
    addFilterButton: {
        backgroundColor: '#ffffff',
        border: 'none',
        borderRadius: 8,
        padding: '6px 12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        cursor: 'pointer',
        boxShadow: 'inset 0px -1px 0px 0px #b5b5b5, inset 0px 0px 0px 1px rgba(0,0,0,0.1), inset 0px 0.5px 0px 1.5px white',
        alignSelf: 'center',
    },
    addFilterText: {
        fontSize: 14,
        color: '#303030',
        fontWeight: 400,
        lineHeight: '20px',
    },
    checkboxGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
    },
    checkboxRow: {
        display: 'flex',
        gap: 8,
        alignItems: 'center',
    },
    checkbox: {
        width: 16,
        height: 16,
        border: '0.66px solid #8a8a8a',
        borderRadius: 4,
        backgroundColor: 'white',
        boxSizing: 'border-box',
    },
    checkboxLabel: {
        fontSize: 13,
        color: '#303030',
        lineHeight: '20px',
    },
    divider: {
        height: 0,
        borderTop: '1px solid #ebebeb',
        width: '100%',
        boxSizing: 'border-box',
        margin: '32px 0',
    },
    footer: {
        width: '100%',
        maxWidth: 1040,
        display: 'flex',
        justifyContent: 'flex-end',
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
