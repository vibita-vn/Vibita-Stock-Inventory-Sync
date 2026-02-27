
import { useNavigate } from "@remix-run/react";
import { useState } from "react";

export default function FeedDetailPage() {
    const navigate = useNavigate();
    const [showSample, setShowSample] = useState(false);

    return (
        <div style={styles.page}>
            {/* Header Area */}
            <div style={styles.headerContainer}>
                {/* Title */}
                <div style={styles.titleRow}>
                    <div style={styles.backIcon} onClick={() => navigate(-1)}>
                        <ArrowLeftIcon />
                    </div>
                    <h5 style={styles.pageTitle}>Feed details</h5>
                </div>

                {/* Status Badge */}
                <div style={styles.statusBadge}>
                    <div style={styles.statusBadgeLeft}>
                        <div style={styles.statusIconContainer}>
                            <UploadIconSmall />
                        </div>
                        <span style={styles.statusTextPrimary}>Update</span>
                    </div>
                    <div style={styles.statusBadgeRight}>
                        <span style={styles.statusTextSecondary}>File-danh-sach-san-pham</span>
                    </div>
                </div>
            </div>

            {/* Content Column */}
            <div style={styles.contentColumn}>

                {/* Card 1: Overview */}
                <div style={styles.card}>
                    <div style={styles.cardHeader}>
                        <h6 style={styles.cardTitle}>Overview</h6>
                    </div>

                    <div style={styles.cardContent}>
                        {/* Matching Column Section */}
                        <div style={styles.sectionHeaderRow}>
                            <h6 style={styles.sectionTitle}>Matching column (1)</h6>
                            <div style={styles.editLink} onClick={() => navigate('/app/feed-mapping')}>
                                <span>Edit</span>
                                <EditIcon />
                            </div>
                        </div>
                        <p style={styles.sectionSubtitle}>SKU (Variant's SKU)</p>

                        <div style={styles.bigNumberRow}>
                            <span style={styles.bigNumber}>10</span>
                            <span style={styles.bigNumberLabel}>Product key separator</span>
                        </div>

                        {/* Info Banner */}
                        <div style={styles.bannerInfo}>
                            <div style={styles.bannerIcon}>
                                <InfoIcon />
                            </div>
                            <p style={styles.bannerText}>Update duplicate product with same product identifier</p>
                        </div>
                    </div>

                    <div style={styles.divider} />

                    <div style={styles.splitSection}>
                        {/* Filter Column */}
                        <div style={styles.splitColumn}>
                            <div style={styles.sectionHeaderRow}>
                                <h6 style={styles.sectionTitle}>Filter</h6>
                                <div style={styles.editLink} onClick={() => navigate('/app/feed-filter')}>
                                    <span>Edit</span>
                                    <EditIcon />
                                </div>
                            </div>

                            <div style={styles.filterRow}>
                                <span style={styles.filterLabel}>Store product filter:</span>
                                <div style={styles.tagGroup}>
                                    <div style={styles.tagDisabled}>Published</div>
                                    <span style={styles.filterText}>equal to</span>
                                    <div style={styles.tagDisabled}>Any</div>
                                </div>
                            </div>
                        </div>

                        <div style={styles.verticalDivider} />

                        {/* Advanced Settings Column */}
                        <div style={styles.splitColumn}>
                            <div style={styles.sectionHeaderRow}>
                                <h6 style={styles.sectionTitle}>Advanced settings (0)</h6>
                                <div style={styles.editLink} onClick={() => navigate('/app/feed-settings')}>
                                    <span>Edit</span>
                                    <EditIcon />
                                </div>
                            </div>

                            <div style={styles.advancedSettingRow}>
                                <div style={styles.tagGroup}>
                                    <div style={styles.tagDisabled}>Auto publish product</div>
                                    <span style={styles.filterText}>equal to</span>
                                    <div style={styles.tagDisabled}>No action</div>
                                </div>
                            </div>
                            <div style={styles.advancedSettingRow}>
                                <div style={styles.tagGroup}>
                                    <div style={styles.tagDisabled}>Auto unpublish / archive</div>
                                    <span style={styles.filterText}>equal to</span>
                                    <div style={styles.tagDisabled}>No action</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 2: Connection */}
                <div style={styles.card}>
                    <div style={styles.cardHeader}>
                        <h6 style={styles.cardTitle}>Connection</h6>
                        <div style={styles.learnMoreRow}>
                            <a href="#" style={styles.link}>Learn more</a>
                            <QuestionCircleIcon />
                        </div>
                    </div>

                    <div style={styles.cardContent}>
                        <p style={styles.label}>Update File</p>

                        {/* Dropzone */}
                        <div style={styles.dropzone}>
                            <div style={styles.uploadButton}>
                                <UploadCloudIcon />
                                <span style={styles.uploadText}>Click/drop your feed file for manual upload</span>
                            </div>
                            <p style={styles.dropzoneSubtext}>File can also uploaded in dashboard. If file is compressed (.zip or .gz), file format must be specified below.</p>
                        </div>

                        {/* Checkbox */}
                        <div style={styles.checkboxRow}>
                            <div style={styles.checkbox} />
                            <span style={styles.checkboxLabel}>Process automatically after upload</span>
                        </div>

                        {/* Actions */}
                        <div style={styles.actionRow}>
                            <div style={styles.buttonsGroup}>
                                <button style={styles.secondaryButton}>Preview sync</button>
                                <button style={styles.primaryButton}>Start process</button>
                            </div>
                            <a href="#" style={styles.linkSmall}>What is preview sync?</a>
                        </div>
                    </div>
                </div>

                {/* Card 3: Activity Logs */}
                <div style={styles.card}>
                    <div style={styles.cardHeader}>
                        <h6 style={styles.cardTitle}>Activity logs</h6>
                        {showSample ? (
                            <div style={styles.sampleBadge}>
                                <span style={styles.sampleBadgeText}>Sample</span>
                            </div>
                        ) : (
                            <button style={styles.secondaryButtonSmall} onClick={() => setShowSample(true)}>Show sample</button>
                        )}
                    </div>

                    {showSample ? (
                        <div style={styles.logListContainer}>
                            <div style={styles.tabsContainer}>
                                <div style={{ ...styles.tabItem, fontWeight: 700 }}>All</div>
                                <div style={styles.tabSuccess}>Success</div>
                                <div style={styles.tabItem}>Fail</div>
                            </div>

                            <div style={styles.logRows}>
                                <LogItem index={0} isFirst />
                                <LogItem index={1} />
                                <LogItem index={2} />
                                <LogItem index={3} isLast />
                            </div>
                        </div>
                    ) : (
                        <div style={styles.emptyStateContainer}>
                            <img src="/assets/empty-box.png" alt="Empty Activity Logs" style={styles.emptyImage} />
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

function LogItem({ index, isFirst, isLast }) {
    const isOdd = index % 2 === 0; // 0, 2 are "odd" visually (1st, 3rd)
    const bgStyle = isOdd ? { backgroundColor: '#f3f3f3' } : {};
    const radiusStyle = isFirst ? { borderRadius: '12px 12px 0 0' } : isLast ? { borderRadius: '0 0 12px 12px' } : {};

    return (
        <div style={{ ...styles.logItem, ...bgStyle, ...radiusStyle }}>
            <div style={styles.logInfo}>
                <span style={styles.logUser}>User: Jan 24, 3:36 am</span>
                <span style={styles.logTime}>run less than a minute</span>
            </div>

            <div style={styles.logBadge}>
                <span style={{ fontWeight: 700 }}>3</span> updated / <span style={{ fontWeight: 700 }}>812</span> total products
                <span style={{ fontWeight: 700, marginLeft: 4 }}>More &gt;</span>
            </div>

            <span style={styles.logAge}>( 2 years ago )</span>
        </div>
    )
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
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 9.33333V2.33334M7 2.33334L4.08333 5.25001M7 2.33334L9.91667 5.25001M2.33333 11.6667H11.6667" stroke="white" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function EditIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M11.0505 5.20005L14.7997 8.95005M12.95 2.86672C13.2519 2.56468 13.6268 2.36647 14.0321 2.29413C14.4374 2.22179 14.857 2.27814 15.2435 2.45693C15.63 2.63573 15.9682 2.92987 16.2201 3.30691C16.4721 3.68394 16.6279 4.12891 16.6699 4.59196C16.7119 5.05501 16.6384 5.51752 16.4578 5.92758C16.2771 6.33763 15.9964 6.67895 15.6473 6.91307C15.2981 7.14719 14.8943 7.26492 14.481 7.25299C14.0676 7.24106 13.6612 7.10002 13.3072 6.84505L4.16634 16H2.5V14.3334L11.8338 4.99922C12.1264 4.70648 12.5234 4.542 12.9372 4.542C13.3509 4.542 13.7479 4.70648 14.0405 4.99922L12.95 2.86672Z" stroke="#005bd3" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function InfoIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 15.8333C13.2217 15.8333 15.8333 13.2217 15.8333 10C15.8333 6.77834 13.2217 4.16669 10 4.16669C6.77833 4.16669 4.16667 6.77834 4.16667 10C4.16667 13.2217 6.77833 15.8333 10 15.8333Z" stroke="#002133" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 10V13.3333" stroke="#002133" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 6.66669H10.0083" stroke="#002133" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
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

function UploadCloudIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M11.0002 9.49332C12.1623 9.77123 13.0645 10.7495 13.2589 11.9754C13.4533 13.2014 12.9103 14.4093 11.8841 15.034C10.8579 15.6587 9.58474 15.5562 8.66016 14.7745L8.00016 14.2167L7.34016 14.7745C6.41559 15.5562 5.14243 15.6587 4.11624 15.034C3.09005 14.4093 2.54701 13.2014 2.74144 11.9754C2.93587 10.7495 3.83804 9.77123 5.00016 9.49332" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 10V3.33334" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5.3335 6.00001L8.00016 3.33334L10.6668 6.00001" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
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
    headerContainer: {
        width: '100%',
        maxWidth: 1040,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    titleRow: {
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
    statusBadge: {
        border: '1px solid rgba(138,138,138,0.2)',
        borderRadius: 8,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'transparent',
    },
    statusBadgeLeft: {
        backgroundColor: '#e6e6e6',
        borderRight: '1px solid rgba(138,138,138,0.2)',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: 4,
    },
    statusIconContainer: {
        width: 24,
        height: 24,
        borderRadius: 100,
        backgroundColor: '#d188f3', // Purple
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    statusTextPrimary: {
        fontSize: 14,
        fontWeight: 400,
        color: '#303030',
        lineHeight: '20px',
    },
    statusBadgeRight: {
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
    },
    statusTextSecondary: {
        fontSize: 14,
        fontWeight: 400,
        color: '#303030',
        lineHeight: '20px',
    },
    contentColumn: {
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        width: '100%',
        maxWidth: 1040,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: '32px 0',
        boxShadow: '0px 0px 0px 0px rgba(0,0,0,0.06), 0px 0.5px 0.5px 0px rgba(0,0,0,0.04), 0px 1px 1px 0px rgba(0,0,0,0.03), 0px 2px 2px 0px rgba(0,0,0,0.02), 0px 3px 3px 0px rgba(0,0,0,0.02), 0px 5px 5px 0px rgba(0,0,0,0.03)',
        width: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
    },
    cardHeader: {
        padding: '0 30px',
        marginBottom: 20,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 700,
        color: '#303030',
        margin: 0,
        letterSpacing: '-0.2px',
        lineHeight: '20px',
    },
    cardContent: {
        padding: '0 30px',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
    },
    sectionHeaderRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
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
        color: '#303030',
        margin: 0,
    },
    editLink: {
        display: 'flex',
        gap: 4,
        alignItems: 'center',
        color: '#005bd3',
        fontSize: 14,
        cursor: 'pointer',
    },
    bigNumberRow: {
        display: 'flex',
        alignItems: 'flex-end',
        gap: 8,
    },
    bigNumber: {
        fontSize: 50,
        fontWeight: 700,
        lineHeight: '40px',
        color: '#303030',
        letterSpacing: '-0.3px',
    },
    bigNumberLabel: {
        fontSize: 13,
        color: '#303030',
        paddingBottom: 4,
    },
    bannerInfo: {
        backgroundColor: '#eaf4ff',
        borderRadius: 8,
        padding: 8,
        display: 'flex',
        gap: 8,
        alignItems: 'flex-start',
    },
    bannerIcon: {
        width: 20,
        height: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    bannerText: {
        fontSize: 13,
        fontWeight: 400,
        color: '#002133',
        margin: 0,
        lineHeight: '20px',
    },
    divider: {
        height: 0,
        borderTop: '1px solid #ebebeb',
        width: '100%',
        boxSizing: 'border-box',
        margin: '30px 0',
    },
    splitSection: {
        display: 'flex',
        gap: 30,
        padding: '0 30px',
    },
    splitColumn: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
    },
    verticalDivider: {
        width: 0,
        borderRight: '1px solid #ebebeb',
    },
    filterRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 20,
    },
    filterLabel: {
        fontSize: 13,
        fontWeight: 400,
        color: '#303030',
    },
    tagGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
    },
    tagDisabled: {
        backgroundColor: 'rgba(0,0,0,0.05)',
        borderRadius: 8,
        padding: '6px 12px',
        fontSize: 13,
        color: '#b5b5b5',
        lineHeight: '20px',
    },
    filterText: {
        fontSize: 13,
        color: '#303030',
    },
    advancedSettingRow: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        width: '100%',
    },
    learnMoreRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 9,
    },
    link: {
        fontSize: 13,
        color: '#005bd3',
        textDecoration: 'none',
        lineHeight: '20px',
    },
    linkSmall: {
        fontSize: 12,
        color: '#005bd3',
        textDecoration: 'none',
        lineHeight: '16px',
    },
    label: {
        fontSize: 13,
        color: '#303030',
        lineHeight: '20px',
    },
    dropzone: {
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
        borderRadius: 8,
        padding: '6px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        boxShadow: 'inset 0px -1px 0px 0px #b5b5b5, inset 0px 0px 0px 1px rgba(0,0,0,0.1), inset 0px 0.5px 0px 1.5px white',
    },
    uploadText: {
        fontSize: 14,
        color: '#303030',
    },
    dropzoneSubtext: {
        fontSize: 14,
        color: '#616161',
        textAlign: 'center',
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
    actionRow: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        marginTop: 10,
    },
    buttonsGroup: {
        display: 'flex',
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
        height: 36,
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
        height: 36,
    },
    secondaryButtonSmall: {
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
    emptyStateContainer: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 200,
    },
    emptyImage: {
        maxWidth: 228,
        height: 'auto',
    },
    sampleBadge: {
        backgroundColor: '#ffeb78',
        borderRadius: 8,
        padding: '2px 8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sampleBadgeText: {
        fontSize: 12,
        color: '#4f4700',
    },
    logListContainer: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        padding: '0 30px',
        boxSizing: 'border-box',
    },
    tabsContainer: {
        backgroundColor: '#f3f3f3',
        borderRadius: 12,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        padding: '0 4px',
        width: 'fit-content',
    },
    tabItem: {
        padding: '0 16px',
        fontSize: 13,
        color: '#303030',
        cursor: 'pointer',
    },
    tabSuccess: {
        backgroundColor: 'rgba(138,138,138,0.3)',
        borderRadius: 8,
        padding: '0 16px',
        fontSize: 13,
        fontWeight: 700,
        color: '#014b40',
        height: 28,
        display: 'flex',
        alignItems: 'center',
    },
    logRows: {
        backgroundColor: 'rgba(247,247,247,0.5)',
        borderRadius: 12,
        display: 'flex',
        flexDirection: 'column',
    },
    logItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 30px',
    },
    logInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
    },
    logUser: {
        fontSize: 14,
        color: '#303030',
    },
    logTime: {
        fontSize: 12,
        color: '#616161',
    },
    logBadge: {
        backgroundColor: 'rgba(145,208,255,0.5)',
        borderRadius: 12,
        padding: '12px 30px',
        fontSize: 12,
        color: '#003a5a',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
    },
    logAge: {
        fontSize: 13,
        fontWeight: 700,
        color: '#303030',
    }
}
