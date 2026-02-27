
import { useNavigate } from "@remix-run/react";
import { useState } from "react";

export default function FeedMappingPage() {
    const navigate = useNavigate();

    return (
        <div style={styles.page}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.backRow}>
                    <div style={styles.backIcon} onClick={() => navigate(-1)}>
                        <ArrowLeftIcon />
                    </div>
                    <h5 style={styles.pageTitle}>Step 2: Matching column</h5>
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
                        <div style={styles.stepIconContainerActive}>
                            <UploadIconSmall />
                        </div>
                        <span style={styles.stepTextActive}>File-danh-sach-san-pham</span>
                    </div>
                </div>
            </div>

            {/* Main Content Card */}
            <div style={styles.cardContainer}>

                {/* Section 1: Product Identifier */}
                <div style={styles.section}>
                    <div style={styles.sectionHeaderV}>
                        <h6 style={styles.sectionTitle}>Product identifier</h6>
                        <p style={styles.sectionSubtitle}>To match the identifier from feed to store</p>
                    </div>

                    <div style={styles.row}>
                        <div style={{ flex: 1 }}>
                            <label style={styles.label}>Search store field</label>
                            <div style={styles.selectInput}>
                                <span style={styles.inputValue}>SKU (Variant’s SKU)</span>
                                <SelectArrowsIcon />
                            </div>
                        </div>
                        <div style={styles.chip}>
                            <div style={styles.chipContent}>
                                <SettingsIcon />
                                <span style={styles.chipText}>Smart Setting</span>
                            </div>
                        </div>
                    </div>

                    <div style={styles.row}>
                        <div style={{ flex: 1 }}>
                            <div style={styles.inputGroup}>
                                <span style={styles.inputPlaceholder}>Column name/ Index (eg:SKU,1 )</span>
                                <MaximizeIcon />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 2: Store product field(s) */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <div style={styles.sectionHeaderV}>
                            <h6 style={styles.sectionTitle}>Store product field(s)</h6>
                            <p style={styles.sectionSubtitle}>Only matching field will be updated to store</p>
                        </div>
                        <div style={styles.learnMoreRow}>
                            <a href="#" style={styles.link}>Learn more</a>
                            <QuestionCircleIcon />
                        </div>
                    </div>

                    {/* Mapped Item Example (Static) */}
                    <div style={styles.mappedItem}>
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <label style={styles.label}>Search store field</label>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Produce's title</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={styles.chip}>
                                <div style={styles.chipContent}>
                                    <SettingsIcon />
                                    <span style={styles.chipText}>Smart Setting</span>
                                </div>
                            </div>
                        </div>
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <div style={styles.inputGroup}>
                                    <span style={styles.inputPlaceholder}>Column name/ Index (eg:SKU,1 )</span>
                                    <MaximizeIcon />
                                </div>
                            </div>
                        </div>
                        <div style={styles.toggleRow}>
                            <div style={styles.toggleOptionActive}>Mapping</div>
                            <div style={styles.toggleOption}>Fixed value</div>
                        </div>
                    </div>

                    <div style={styles.dropArea}>
                        <button style={styles.addButton}>
                            <PlusIcon />
                            <span style={styles.addButtonText}>Add more field</span>
                        </button>
                    </div>
                </div>

                {/* Section 3: Product options (variations) */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <div style={styles.sectionHeaderV}>
                            <h6 style={styles.sectionTitle}>Product options (variations)</h6>
                            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                <a href="#" style={styles.link}>What is product variations?</a>
                                <span style={styles.sectionSubtitle}>Grouped together under a single product</span>
                            </div>
                        </div>
                        <div style={styles.learnMoreRow}>
                            <a href="#" style={styles.link}>Learn more</a>
                            <QuestionCircleIcon />
                        </div>
                    </div>

                    {/* Mapped Item Example (Static) */}
                    <div style={styles.mappedItem}>
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <label style={styles.label}>Search store field</label>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Variant group</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={styles.chip}>
                                <div style={styles.chipContent}>
                                    <SettingsIcon />
                                    <span style={styles.chipText}>Smart Setting</span>
                                </div>
                            </div>
                        </div>
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <div style={styles.inputGroup}>
                                    <span style={styles.inputPlaceholder}>Column name/ Index (eg:SKU,1 )</span>
                                    <MaximizeIcon />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={styles.dropArea}>
                        <button style={styles.addButton}>
                            <PlusIcon />
                            <span style={styles.addButtonText}>Add option</span>
                        </button>
                    </div>
                </div>

                {/* Section 4: Custom data (metafield) */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <div style={styles.sectionHeaderV}>
                            <h6 style={styles.sectionTitle}>Custom data (metafield)</h6>
                            <p style={styles.sectionSubtitle}>Customize additional product info (eg. height, length, ETA etc)</p>
                        </div>
                        <div style={styles.learnMoreRow}>
                            <a href="#" style={styles.link}>Learn more</a>
                            <QuestionCircleIcon />
                        </div>
                    </div>

                    {/* Mapped Item Example (Static) */}
                    <div style={styles.mappedItem}>
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <div style={styles.selectInput}>
                                    <span style={styles.inputValue}>Metafield namespace ande key</span>
                                    <SelectArrowsIcon />
                                </div>
                            </div>
                            <div style={styles.chip}>
                                <div style={styles.chipContent}>
                                    <SettingsIcon />
                                    <span style={styles.chipText}>Smart Setting</span>
                                </div>
                            </div>
                        </div>
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <label style={styles.label}>Metafield owner</label>
                                <div style={styles.staticInput}>
                                    Variant
                                </div>
                            </div>
                        </div>
                        <div style={styles.row}>
                            <div style={{ flex: 1 }}>
                                <div style={styles.inputGroup}>
                                    <span style={styles.inputPlaceholder}>Column name/ Index (eg:SKU,1 )</span>
                                    <MaximizeIcon />
                                </div>
                            </div>
                        </div>
                        <div style={styles.toggleRow}>
                            <div style={styles.toggleOptionActive}>Mapping</div>
                            <div style={styles.toggleOption}>Fixed value</div>
                        </div>
                    </div>

                    <div style={styles.dropArea}>
                        <button style={styles.addButton}>
                            <PlusIcon />
                            <span style={styles.addButtonText}>Add more field</span>
                        </button>
                    </div>
                </div>

            </div>

            {/* Footer Buttons */}
            <div style={styles.footer}>
                <button style={styles.secondaryButton} onClick={() => navigate('/app/feed-manager')}>
                    <ArrowLeftIconSmall />
                    Back
                </button>
                <button style={styles.primaryButton} onClick={() => navigate('/app/feed-filter')}>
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

function UploadIconSmall() {
    return (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 9.33333V2.33334M7 2.33334L4.08333 5.25001M7 2.33334L9.91667 5.25001M2.33333 11.6667H11.6667" stroke="white" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function SettingsIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2.5 8H13.5M2.5 4H13.5M2.5 12H13.5" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="5" cy="4" r="1.5" fill="#e3e3e3" stroke="#303030" strokeWidth="1.33" />
            <circle cx="11" cy="8" r="1.5" fill="#e3e3e3" stroke="#303030" strokeWidth="1.33" />
            <circle cx="5" cy="12" r="1.5" fill="#e3e3e3" stroke="#303030" strokeWidth="1.33" />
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

function PlusIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3.33334V12.6667M3.33333 8H12.6667" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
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
    stepIconContainerActive: {
        width: 24,
        height: 24,
        borderRadius: 100,
        backgroundColor: '#d188f3', // Active is also purple in design 39:347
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
    cardContainer: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 32,
        boxShadow: '0px 0px 0px 0px rgba(0,0,0,0.06), 0px 0.5px 0.5px 0px rgba(0,0,0,0.04), 0px 1px 1px 0px rgba(0,0,0,0.03), 0px 2px 2px 0px rgba(0,0,0,0.02), 0px 3px 3px 0px rgba(0,0,0,0.02), 0px 5px 5px 0px rgba(0,0,0,0.03)',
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
        gap: 16,
    },
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end', // Aligns bottom of text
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
    row: {
        display: 'flex',
        gap: 8,
        alignItems: 'flex-end', // Align input bottoms
        width: '100%',
    },
    label: {
        fontSize: 14,
        fontWeight: 700,
        color: '#303030',
        marginBottom: 4,
        display: 'block',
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
    staticInput: {
        backgroundColor: '#ffffff',
        border: '0.66px solid #8a8a8a',
        borderRadius: 8,
        height: 32,
        padding: '6px 12px',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        boxSizing: 'border-box',
        fontSize: 13,
        color: '#616161',
    },
    inputValue: {
        fontSize: 13,
        color: '#303030',
    },
    chip: {
        backgroundColor: '#e3e3e3',
        borderRadius: 8,
        padding: '4px 12px',
        height: 32,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
    },
    chipContent: {
        display: 'flex',
        alignItems: 'center',
        gap: 2,
    },
    chipText: {
        fontSize: 12,
        color: '#303030',
        marginLeft: 2,
    },
    inputGroup: {
        backgroundColor: '#ffffff',
        border: '0.66px solid rgba(138, 138, 138, 0.4)',
        borderRadius: 8,
        height: 32,
        padding: '6px 12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        boxSizing: 'border-box',
    },
    inputPlaceholder: {
        fontSize: 13,
        color: '#b5b5b5',
    },
    mappedItem: {
        border: '1px dashed #ccc',
        borderRadius: 12,
        padding: 30,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        backgroundColor: '#fff',
    },
    toggleRow: {
        display: 'flex',
        border: '1px solid #ebebeb',
        borderRadius: 8,
        height: 28,
        width: 'fit-content',
        overflow: 'hidden',
    },
    toggleOption: {
        padding: '0 30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 12,
        color: '#303030',
        backgroundColor: '#f3f3f3',
        cursor: 'pointer',
    },
    toggleOptionActive: {
        padding: '0 30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 12,
        color: '#303030',
        backgroundColor: '#ffffff',
        cursor: 'pointer',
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
    addButton: {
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
    },
    addButtonText: {
        fontSize: 14,
        color: '#303030',
    },
    footer: {
        width: '100%',
        maxWidth: 1040,
        display: 'flex',
        justifyContent: 'flex-end', // Align right per design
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
