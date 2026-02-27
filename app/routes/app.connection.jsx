/* ===== Connection Data (Extracted from User HTML) ===== */
const SECTIONS = [
    {
        title: "Connections", // Group title in Figma is "Connections"
        items: [
            { title: "Google Sheet", subtitle: "Via the shared link", iconUrl: "https://cdn.stock-sync.com/images/connection-google-sheet4.svg", badge: "Popular" },
            { title: "FTP", subtitle: "Retrieve from FTP server", iconUrl: "https://cdn.stock-sync.com/images/connection-ftp2.svg", badge: "Popular" },
            { title: "Upload File", subtitle: "Manual feed upload", iconUrl: "https://cdn.stock-sync.com/images/connection-upload-file2.svg" },
            { title: "Download URL", subtitle: "Online downloadable feed file", iconUrl: "https://cdn.stock-sync.com/images/connection-download-file2.svg" },
            { title: "Rest API", subtitle: "Connect to ERP and warehouse", iconUrl: "https://cdn.stock-sync.com/images/connection-restapi2.svg" },
            { title: "Email with Attachment", subtitle: "Feed file attached to email", iconUrl: "https://cdn.stock-sync.com/images/connection-email2.svg" },
            { title: "SFTP", subtitle: "Retrieve from secure SFTP server", iconUrl: "https://cdn.stock-sync.com/images/connection-sftp3.svg" },
            { title: "3rd Party Download", subtitle: "With login credentials", iconUrl: "https://cdn.stock-sync.com/images/connection-3rd-party2.svg" },
            { title: "Dropbox", subtitle: "Via the shared link", iconUrl: "https://cdn.stock-sync.com/images/connection-dropbox2.svg" },
            { title: "Google Shopping", subtitle: "Sync with Google Shopping feed", iconUrl: "https://cdn.stock-sync.com/images/connection-google-shopping3.svg" },
            { title: "Box", subtitle: "Retrieve file from Box link", iconUrl: "https://cdn.stock-sync.com/images/connection-box2.svg" },
            { title: "Soap", subtitle: "Beta", iconUrl: "https://cdn.stock-sync.com/images/connection-soap2.svg" },
            { title: "Zoho Sheet", subtitle: "Sync with Zoho Sheet", iconUrl: "https://cdn.stock-sync.com/images/connection-zoho3.svg" },
            { title: "Dropbox", subtitle: "With password protected", iconUrl: "https://cdn.stock-sync.com/images/connection-dropbox2.svg" },
            { title: "Files.com", subtitle: "Files.com file delivery", iconUrl: "https://cdn.stock-sync.com/images/Filecom.svg" },
            { title: "Printify", subtitle: "", iconUrl: "https://cdn.stock-sync.com/images/printify.svg" },
            { title: "Shopify store full", subtitle: "Slower process for metafields", iconUrl: "https://cdn.stock-sync.com/images/connection-shopify3.svg" },
            { title: "Email with URL", subtitle: "Link to feed file in email", iconUrl: "https://cdn.stock-sync.com/images/connection-email-url2.svg" },
            { title: "Google Sheet (Published)", subtitle: "Sync from publicly accessible sheet", iconUrl: "https://cdn.stock-sync.com/images/connection-google-sheet4.svg" },
        ]
    },
    {
        title: "Platform",
        items: [
            { title: "Shopify store", subtitle: "Requires syncX: Stock Sync app", iconUrl: "https://cdn.stock-sync.com/images/connection-shopify3.svg" },
            { title: "WooCommerce", subtitle: "Requires WooCommerce API key", iconUrl: "https://cdn.stock-sync.com/images/connection-woocommerce3.svg" },
            { title: "Shopify Custom App", subtitle: "Connect via customizable app", iconUrl: "https://cdn.stock-sync.com/images/connection-shopify3.svg" },
            { title: "Wix Store", subtitle: "Requires syncX: Stock Sync app", iconUrl: "https://cdn.stock-sync.com/images/wix.png" },
            { title: "Shopify Public Store", subtitle: "Requires store name", iconUrl: "https://cdn.stock-sync.com/images/connection-shopify3.svg" },
            { title: "Bigcommerce Store", subtitle: "Requires syncX: Stock Sync app", iconUrl: "https://cdn.stock-sync.com/images/connection-bigcommerce2.svg" },
            { title: "Square Store", subtitle: "Requires syncX: Stock Sync app", iconUrl: "https://cdn.stock-sync.com/images/connection-square2.svg" },
            { title: "Odoo", subtitle: "", iconUrl: "https://cdn.stock-sync.com/images/Odoo-logo.svg" },
            { title: "Azure Blob", subtitle: "Retrieve from Azure Blob Storage", iconUrl: "https://cdn.stock-sync.com/images/connection-azure4.svg" },
            { title: "DigitalOcean", subtitle: "Sync data from DigitalOcean storage", iconUrl: "https://cdn.stock-sync.com/images/digital_ocean.svg" },
            { title: "Squarespace Store", subtitle: "Requires syncX: Stock Sync app", iconUrl: "https://cdn.stock-sync.com/images/squarespace-logo-connection.svg" },
            { title: "Airtable API", subtitle: "Sync data from Airtable V2 API", iconUrl: "https://cdn.stock-sync.com/images/connection-airtable3.svg" },
        ]
    },
    {
        title: "Suppliers",
        items: [
            { title: "VidaXL (DropXL)", subtitle: "Furniture, Home & Garden", iconUrl: "https://cdn.stock-sync.com/images/nl.svg" },
            { title: "Hill Interiors", subtitle: "Home & Garden", iconUrl: "https://cdn.stock-sync.com/images/gb.svg" },
            { title: "Global Crafts", subtitle: "Wholesale Distribution", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "FragranceX", subtitle: "Health & Beauty", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "MMA Silver (New Arrival)", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "SanMar FTP", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "4akid Store", subtitle: "Mother & Kids", iconUrl: "https://cdn.stock-sync.com/images/za.svg" },
            { title: "Dear Lover Dropship", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/cn.svg" },
            { title: "MMA Silver (Bestsellers)", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "Brands Distribution", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "Elegant Moments Lingerie", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "PRV", subtitle: "Engineering & Fabrication", iconUrl: "https://cdn.stock-sync.com/images/nz.svg" },
            { title: "Rectron Data Feed", subtitle: "Technology", iconUrl: "https://cdn.stock-sync.com/images/za.svg" },
            { title: "Artisan Furniture", subtitle: "Furniture", iconUrl: "https://cdn.stock-sync.com/images/gb.svg" },
            { title: "Daisy Corset", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "Green Supply", subtitle: "Health / Beauty, Home / Garden", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "BTS Wholesaler", subtitle: "Health & Beauty", iconUrl: "https://cdn.stock-sync.com/images/gb.svg" },
            { title: "New Temptations", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/gb.svg" },
            { title: "Alterego XML Images", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/gb.svg" },
            { title: "Dropshipping B2B Portal", subtitle: "Fashion, Gifts & Gadgets", iconUrl: "https://cdn.stock-sync.com/images/gb.svg" },
            { title: "Dropship Zone API", subtitle: "Dropshipping Supplier", iconUrl: "https://cdn.stock-sync.com/images/au.svg" },
            { title: "Windsor", subtitle: "Wholesale Distribution", iconUrl: "https://cdn.stock-sync.com/images/au.svg" },
            { title: "FastFurnishings", subtitle: "Home & Garden", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "S&S Active Wear - US", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "Coaster Co. of America", subtitle: "Furniture", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "Alamode Fashion Jewelry", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/us.svg" },
            { title: "Matterhorn", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/gb.svg" },
            { title: "Alterego CSV", subtitle: "Fashion", iconUrl: "https://cdn.stock-sync.com/images/gb.svg" },
        ]
    },
    {
        title: "Marketplace",
        items: []
    }
];

import { useNavigate } from "@remix-run/react";

export default function ConnectionPage() {
    const navigate = useNavigate();

    return (
        <div style={styles.page}>
            <div style={styles.header}>
                <div style={styles.backRow}>
                    <div style={styles.backIcon} onClick={() => navigate(-1)}>
                        <ArrowLeftIcon />
                    </div>
                    <h5 style={styles.pageTitle}>Select connection</h5>
                </div>
            </div>

            <div style={styles.cardContainer}>
                <div style={styles.contentHeader}>
                    <h6 style={styles.title}>Connection</h6>
                    <p style={styles.subtitle}>Select how to retrieve feed file from supplier/dropshipper</p>
                </div>

                <div style={styles.filterRow}>
                    <div style={styles.searchContainer}>
                        <div style={styles.inputWrapper}>
                            <div style={styles.searchIcon}>
                                <SearchIcon />
                            </div>
                            <input style={styles.input} />
                        </div>
                        <div style={styles.filterBtn}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <FilterIcon />
                                <span style={styles.filterText}>Filter</span>
                            </div>
                            <ChevronDownIcon />
                        </div>
                    </div>

                    <div style={styles.chips}>
                        <div style={styles.chip}>Connections (27)</div>
                        <div style={styles.chip}>Platform (17)</div>
                        <div style={styles.chip}>Suppliers (248)</div>
                        <div style={styles.chip}>Marketplace (7)</div>
                    </div>
                </div>

                <div style={styles.sectionsContainer}>
                    {SECTIONS.map((section) => (
                        <div key={section.title} style={styles.section}>
                            {section.items.length > 0 && (
                                <>
                                    <h6 style={styles.sectionTitle}>{section.title}</h6>
                                    <div style={styles.grid}>
                                        {section.items.map((item, index) => (
                                            <ConnectionCard key={index} item={item} onClick={() => navigate('/app/feed-manager')} />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function ConnectionCard({ item, onClick }) {
    return (
        <div style={styles.card} onClick={onClick}>
            <div style={styles.iconContainer}>
                {item.iconUrl ? (
                    <img src={item.iconUrl} alt={item.title} style={styles.iconImage} />
                ) : (
                    <div style={styles.iconPlaceholder} />
                )}
            </div>
            <div style={styles.textContainer}>
                <p style={styles.cardTitle}>
                    {item.title}
                </p>
                <p style={styles.cardSubtitle}>{item.subtitle}</p>
            </div>
        </div>
    );
}

/* ===== Icons ===== */
function SearchIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.75 14.75L12.25 12.25" stroke="#8A8A8A" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8.75" cy="8.75" r="4.75" stroke="#8A8A8A" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function FilterIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 8.33333L10 13.3333L15 8.33333" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// Re-using specific paths from Figma output directly to ensure pixel perfect icons
function ChevronDownIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 8.33333L10 13.3333L15 8.33333" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function ArrowLeftIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 15L7.5 10L12.5 5" stroke="#303030" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/* ===== Styles ===== */
const styles = {
    page: {
        backgroundColor: '#f3f3f3', // var(--s-box-strong)
        minHeight: '100vh',
        padding: '80px', // p-[80px]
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
        color: '#303030', // var(--s-text-base)
        margin: 0,
        letterSpacing: '-0.2px',
        lineHeight: '32px',
    },
    cardContainer: {
        backgroundColor: '#ffffff', // var(--s-box-base)
        borderRadius: 12,
        padding: 32,
        boxShadow: '0px 0px 0px 0px rgba(0,0,0,0.06), 0px 0.5px 0.5px 0px rgba(0,0,0,0.04), 0px 1px 1px 0px rgba(0,0,0,0.03), 0px 2px 2px 0px rgba(0,0,0,0.02), 0px 3px 3px 0px rgba(0,0,0,0.02), 0px 5px 5px 0px rgba(0,0,0,0.03)',
        width: '100%',
        maxWidth: 1040,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
    },
    contentHeader: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: 700, // Bold
        color: '#303030',
        margin: 0,
        lineHeight: '20px',
        letterSpacing: '-0.2px',
    },
    subtitle: {
        fontSize: 13,
        fontWeight: 400, // Regular
        color: '#616161', // var(--s-text-subdued)
        margin: 0,
    },
    filterRow: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
    },
    searchContainer: {
        display: 'flex',
        gap: 12,
        width: '100%',
    },
    inputWrapper: {
        flex: 1,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    input: {
        width: '100%',
        padding: '6px 6px 6px 34px', // Icon padding: 6px + 20px icon + ...
        borderRadius: 8,
        border: '0.66px solid rgba(138, 138, 138, 0.4)',
        outline: 'none',
        height: 32, // Based on py-6px and font size? Figma says py-[6px]. With border it's roughly 32-34px.
        boxSizing: 'border-box',
        fontSize: 14,
    },
    searchIcon: {
        position: 'absolute',
        left: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterBtn: {
        backgroundColor: '#f3f3f3', // var(--s-box-strong)
        border: '0.66px solid rgba(138, 138, 138, 0.4)',
        borderRadius: 8,
        padding: '0 20px',
        height: 32, // Matching input height
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        cursor: 'pointer',
    },
    filterText: {
        fontSize: 14,
        fontWeight: 700, // Bold
        color: '#303030',
    },
    chips: {
        display: 'flex',
        gap: 12,
    },
    chip: {
        backgroundColor: 'rgba(0,0,0,0.06)', // var(--s-chip)
        borderRadius: 8,
        padding: '2px 8px',
        fontSize: 12,
        fontWeight: 400,
        color: '#616161', // var(--s-text-subdued)
        cursor: 'pointer',
        lineHeight: '16px',
    },
    sectionsContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 600, // SemiBold
        color: '#616161',
        margin: 0,
        lineHeight: '20px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', // Cards seem small? Figma says card width approx 173px in variant, others might be flex. Grid is good.
        gap: 28, // gap-[28px]
    },
    card: {
        border: '1px solid rgba(138, 138, 138, 0.4)',
        borderRadius: 8,
        height: 126,
        padding: '12px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        cursor: 'pointer',
        boxSizing: 'border-box',
        backgroundColor: '#fff',
    },
    iconContainer: {
        width: 60,
        height: 60,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconImage: {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        pointerEvents: 'none',
    },
    iconPlaceholder: {
        width: '100%',
        height: '100%',
        backgroundColor: '#eee',
        borderRadius: '50%',
    },
    textContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        width: '100%', // w-[141px] in Figma but flexible is better here
        textAlign: 'center',
    },
    cardTitle: {
        fontSize: 14, // TextMd
        fontWeight: 500, // Medium
        color: '#303030',
        margin: 0,
        lineHeight: '20px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        maxWidth: '100%',
    },
    cardSubtitle: {
        fontSize: 11, // TextXs
        fontWeight: 400, // Regular
        color: '#b5b5b5', // var(--s-text-disabled)
        margin: 0,
        lineHeight: '12px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        maxWidth: '100%',
    },
};
