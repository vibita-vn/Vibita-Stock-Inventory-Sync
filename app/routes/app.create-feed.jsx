// import { json } from "@remix-run/node";
import { Link, useLoaderData, useNavigate } from "@remix-run/react";
import dashboardStyles from "../styles/dashboard.css?url";

export const links = () => [{ rel: "stylesheet", href: dashboardStyles }];

export const loader = async ({ request }) => {
    return new Response(JSON.stringify({
        feedLimit: { used: 1, max: 3 },
        totalProducts: { used: 9, max: 10000 },
        noChargeFeedLimit: { used: 1, max: 10 },
        creditsFeedLimit: { used: 1, max: 10 },
        credits: 0,
    }), { headers: { "Content-Type": "application/json" } });
};

/* ===== Icons (Matches Dashboard 100%) ===== */
const UpdateIcon = ({ color = "#5C0C81" }) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(3.5, 3.5)">
            <path d="M13 2.76C13 2.95891 12.921 3.14968 12.7803 3.29033C12.6397 3.43098 12.4489 3.51 12.25 3.51C12.0511 3.51 11.8603 3.43098 11.7197 3.29033C11.579 3.14968 11.5 2.95891 11.5 2.76V2.25C11.5 2.05109 11.421 1.86032 11.2803 1.71967C11.1397 1.57902 10.9489 1.5 10.75 1.5H2.25C2.05109 1.5 1.86032 1.57902 1.71967 1.71967C1.57902 1.86032 1.5 2.05109 1.5 2.25V2.76C1.5 2.95891 1.42098 3.14968 1.28033 3.29033C1.13968 3.43098 0.948912 3.51 0.75 3.51C0.551088 3.51 0.360322 3.43098 0.21967 3.29033C0.0790177 3.14968 0 2.95891 0 2.76V2.25C0 1.65326 0.237053 1.08097 0.65901 0.65901C1.08097 0.237053 1.65326 0 2.25 0H10.75C11.3467 0 11.919 0.237053 12.341 0.65901C12.7629 1.08097 13 1.65326 13 2.25V2.76Z" fill={color} />
        </g>
        <g transform="translate(6.25, 6.76)">
            <path d="M4.49953 9.24934C4.49953 9.44825 4.42052 9.63902 4.27986 9.77967C4.13921 9.92032 3.94845 9.99934 3.74953 9.99934C3.55062 9.99934 3.35986 9.92032 3.2192 9.77967C3.07855 9.63902 2.99953 9.44825 2.99953 9.24934V2.55934L1.27953 4.27934C1.20993 4.34894 1.1273 4.40415 1.03637 4.44182C0.945429 4.47949 0.847963 4.49887 0.749533 4.49887C0.651103 4.49887 0.553637 4.47949 0.462699 4.44182C0.371762 4.40415 0.289134 4.34894 0.219533 4.27934C0.149932 4.20974 0.0947226 4.12711 0.057055 4.03617C0.0193874 3.94524 -7.33362e-10 3.84777 0 3.74934C7.33362e-10 3.65091 0.0193874 3.55344 0.057055 3.46251C0.0947226 3.37157 0.149932 3.28894 0.219533 3.21934L3.21953 0.21934C3.36016 0.0788894 3.55078 0 3.74953 0C3.94828 0 4.13891 0.0788894 4.27953 0.21934L7.27953 3.21934C7.34913 3.28894 7.40434 3.37157 7.44201 3.46251C7.47968 3.55344 7.49907 3.65091 7.49907 3.74934C7.49907 3.84777 7.47968 3.94524 7.44201 4.03617C7.40434 4.12711 7.34913 4.20974 7.27953 4.27934C7.20993 4.34894 7.1273 4.40415 7.03637 4.44182C6.94543 4.47949 6.84796 4.49887 6.74953 4.49887C6.6511 4.49887 6.55364 4.47949 6.4627 4.44182C6.37176 4.40415 6.28913 4.34894 6.21953 4.27934L4.49953 2.55934V9.24934Z" fill={color} />
        </g>
    </svg>
);


const ExportIcon = ({ color = "#0A6177" }) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(6.25, 3.5)">
            <path d="M4.49953 9.24934C4.49953 9.44825 4.42052 9.63902 4.27986 9.77967C4.13921 9.92032 3.94845 9.99934 3.74953 9.99934C3.55062 9.99934 3.35986 9.92032 3.2192 9.77967C3.07855 9.63902 2.99953 9.44825 2.99953 9.24934V2.55934L1.27953 4.27934C1.20993 4.34894 1.1273 4.40415 1.03637 4.44182C0.945429 4.47949 0.847963 4.49887 0.749533 4.49887C0.651103 4.49887 0.553637 4.47949 0.462699 4.44182C0.371762 4.40415 0.289134 4.34894 0.219533 4.27934C0.149932 4.20974 0.0947226 4.12711 0.057055 4.03617C0.0193874 3.94524 -1.46672e-09 3.84777 0 3.74934C1.46672e-09 3.65091 0.0193874 3.55344 0.057055 3.46251C0.0947226 3.37157 0.149932 3.28894 0.219533 3.21934L3.21953 0.21934C3.36016 0.0788896 3.55078 0 3.74953 0C3.94828 0 4.13891 0.0788896 4.27953 0.21934L7.27953 3.21934C7.34913 3.28894 7.40434 3.37157 7.44201 3.46251C7.47968 3.55344 7.49907 3.65091 7.49907 3.74934C7.49907 3.84777 7.47968 3.94524 7.44201 4.03617C7.40434 4.12711 7.34913 4.20974 7.27953 4.27934C7.20993 4.34894 7.1273 4.40415 7.03637 4.44182C6.94543 4.47949 6.84796 4.49887 6.74953 4.49887C6.6511 4.49887 6.55364 4.47949 6.4627 4.44182C6.37176 4.40415 6.28913 4.34894 6.21953 4.27934L4.49953 2.55934V9.24934Z" fill={color} />
        </g>
        <g transform="translate(3.5, 13)">
            <path d="M13 0.75C13 0.551088 12.921 0.360323 12.7803 0.21967C12.6397 0.079018 12.4489 0 12.25 0C12.0511 0 11.8603 0.079018 11.7197 0.21967C11.579 0.360323 11.5 0.551088 11.5 0.75V1.51C11.5 1.70891 11.421 1.89968 11.2803 2.04033C11.1397 2.18098 10.9489 2.26 10.75 2.26H2.25C2.05109 2.26 1.86032 2.18098 1.71967 2.04033C1.57902 1.89968 1.5 1.70891 1.5 1.51V0.75C1.5 0.551088 1.42098 0.360323 1.28033 0.21967C1.13968 0.079018 0.948912 0 0.75 0C0.551088 0 0.360322 0.079018 0.21967 0.21967C0.0790177 0.360323 0 0.551088 0 0.75V1.51C0 2.10674 0.237053 2.67903 0.65901 3.10099C1.08097 3.52295 1.65326 3.76 2.25 3.76H10.75C11.3467 3.76 11.919 3.52295 12.341 3.10099C12.7629 2.67903 13 2.10674 13 1.51V0.75Z" fill={color} />
        </g>
    </svg>
);

const PencilIcon = ({ color = "#706910" }) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(3.5, 3.55)">
            <path fillRule="evenodd" clipRule="evenodd" d="M12.155 0.789109C11.9048 0.538931 11.6078 0.340479 11.281 0.205083C10.9541 0.0696875 10.6038 0 10.25 0C9.89621 0 9.54588 0.0696875 9.21902 0.205083C8.89215 0.340479 8.59516 0.538931 8.345 0.789109L7.746 1.38811L7.737 1.37911L6.677 2.43911L6.686 2.44911L0.806 8.32911C0.290209 8.84461 0.000288342 9.54387 0 10.2731V12.1951C0 12.394 0.0790177 12.5848 0.21967 12.7254C0.360322 12.8661 0.551088 12.9451 0.75 12.9451H2.672C3.40123 12.9448 4.1005 12.6549 4.616 12.1391L12.156 4.59911C12.4062 4.34895 12.6046 4.05195 12.74 3.72509C12.8754 3.39823 12.9451 3.0479 12.9451 2.69411C12.9451 2.34031 12.8754 1.98999 12.74 1.66312C12.6046 1.33626 12.4062 1.03927 12.156 0.789109H12.155ZM7.746 3.50911L1.866 9.38911C1.74993 9.50521 1.65787 9.64303 1.59507 9.7947C1.53228 9.94638 1.49997 10.1089 1.5 10.2731V11.4451H2.672C3.003 11.4451 3.322 11.3131 3.555 11.0791L9.435 5.19911L7.746 3.50911ZM10.496 4.13811L11.095 3.53911C11.3043 3.31207 11.4176 3.01289 11.4114 2.70418C11.4051 2.39546 11.2796 2.10114 11.0613 1.8828C10.843 1.66447 10.5486 1.53903 10.2399 1.53275C9.93122 1.52647 9.63204 1.63983 9.405 1.84911L8.807 2.44911L10.496 4.13811Z" fill={color} />
        </g>
    </svg>
);

const TrashIcon = ({ color = "#4A4A4A" }) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10.75, 8.25)">
            <path d="M0.75 0C0.948912 0 1.13968 0.0790175 1.28033 0.21967C1.42098 0.360322 1.5 0.551088 1.5 0.75V5C1.5 5.19891 1.42098 5.38968 1.28033 5.53033C1.13968 5.67098 0.948912 5.75 0.75 5.75C0.551088 5.75 0.360323 5.67098 0.21967 5.53033C0.079018 5.38968 0 5.19891 0 5V0.75C0 0.551088 0.079018 0.360322 0.21967 0.21967C0.360323 0.0790175 0.551088 0 0.75 0Z" fill={color} />
        </g>
        <g transform="translate(7.75, 8.25)">
            <path d="M1.5 0.75C1.5 0.551088 1.42098 0.360322 1.28033 0.21967C1.13968 0.0790175 0.948912 0 0.75 0C0.551088 0 0.360322 0.0790175 0.21967 0.21967C0.0790175 0.360322 0 0.551088 0 0.75V5C0 5.19891 0.0790175 5.38968 0.21967 5.53033C0.360322 5.67098 0.551088 5.75 0.75 5.75C0.948912 5.75 1.13968 5.67098 1.28033 5.53033C1.42098 5.38968 1.5 5.19891 1.5 5V0.75Z" fill={color} />
        </g>
        <g transform="translate(3.5, 2.5)">
            <path fillRule="evenodd" clipRule="evenodd" d="M3.75 2.75C3.75 2.02065 4.03973 1.32118 4.55546 0.805456C5.07118 0.289731 5.77065 0 6.5 0C7.22935 0 7.92882 0.289731 8.44454 0.805456C8.96027 1.32118 9.25 2.02065 9.25 2.75H12.25C12.4489 2.75 12.6397 2.82902 12.7803 2.96967C12.921 3.11032 13 3.30109 13 3.5C13 3.69891 12.921 3.88968 12.7803 4.03033C12.6397 4.17098 12.4489 4.25 12.25 4.25H11.5V9.7C11.5 11.38 11.5 12.22 11.173 12.862C10.8854 13.4265 10.4265 13.8854 9.862 14.173C9.22 14.5 8.38 14.5 6.7 14.5H6.3C4.62 14.5 3.78 14.5 3.138 14.173C2.57354 13.8854 2.11462 13.4265 1.827 12.862C1.5 12.22 1.5 11.38 1.5 9.7V4.25H0.75C0.551088 4.25 0.360322 4.17098 0.21967 4.03033C0.0790177 3.88968 0 3.69891 0 3.5C0 3.30109 0.0790177 3.11032 0.21967 2.96967C0.360322 2.82902 0.551088 2.75 0.75 2.75H3.75ZM5.25 2.75C5.25 2.41848 5.3817 2.10054 5.61612 1.86612C5.85054 1.6317 6.16848 1.5 6.5 1.5C6.83152 1.5 7.14946 1.6317 7.38388 1.86612C7.6183 2.10054 7.75 2.41848 7.75 2.75H5.25ZM3 4.25H10V9.7C10 10.565 9.999 11.123 9.964 11.548C9.931 11.956 9.874 12.107 9.836 12.181C9.69224 12.463 9.46297 12.6922 9.181 12.836C9.107 12.874 8.956 12.931 8.548 12.964C8.123 12.999 7.565 13 6.7 13H6.3C5.435 13 4.877 12.999 4.452 12.964C4.044 12.931 3.893 12.874 3.819 12.836C3.53666 12.6924 3.30702 12.4631 3.163 12.181C3.126 12.107 3.069 11.956 3.036 11.548C3.001 11.123 3 10.565 3 9.7V4.25Z" fill={color} />
        </g>
    </svg>
);

function BackArrowIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.833 10H4.167" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 15.833L4.167 10L10 4.167" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function ChevronDownIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/* ===== Styles ===== */
const styles = {
    page: {
        maxWidth: 1040,
        margin: '0 auto',
        padding: '32px 20px 48px',
        fontFamily: "'Inter', sans-serif",
        color: '#303030',
    },
    backLink: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 16,
        fontWeight: 600,
        color: '#303030',
        textDecoration: 'none',
        marginBottom: 32,
        cursor: 'pointer',
    },
    hero: {
        marginBottom: 32,
    },
    heroTitle: {
        fontSize: 24,
        fontWeight: 700,
        color: '#303030',
        margin: '0 0 8px',
        lineHeight: '32px',
    },
    heroSub: {
        fontSize: 14,
        color: '#5e5e5e',
        margin: 0,
        lineHeight: '20px',
    },
    section: {
        background: '#f3f3f3',
        borderRadius: 12,
        padding: 20,
        marginBottom: 16,
    },
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 700,
        color: '#303030',
        margin: 0,
    },
    sectionMeta: {
        display: 'flex',
        gap: 20,
        fontSize: 12,
        color: '#5e5e5e',
    },
    cardsRow: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 12,
    },
    card: {
        background: '#ffffff',
        borderRadius: 12,
        padding: '24px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        cursor: 'pointer',
        border: '2px solid transparent',
        transition: 'border-color 0.15s, box-shadow 0.15s',
        position: 'relative',
    },
    cardHover: {
        borderColor: '#005bd3',
        boxShadow: '0 0 0 1px #005bd3',
    },
    iconCircle: (bg) => ({
        width: 40,
        height: 40,
        borderRadius: '50%',
        background: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        marginBottom: 12,
    }),
    cardTitle: {
        fontSize: 14,
        fontWeight: 700,
        color: '#303030',
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: 13,
        color: '#5e5e5e',
        lineHeight: '18px',
    },
    badgeMostPopular: {
        position: 'absolute',
        top: 12,
        right: 12,
        background: '#d5ebff', // Light Blue from Figma
        color: '#003a5a',      // Dark Blue from Figma
        fontSize: 11,
        fontWeight: 600,
        padding: '2px 8px',
        borderRadius: 6,
    },
    badgeNew: {
        position: 'absolute',
        top: 12,
        right: 12,
        background: '#cdfed4',
        color: '#014b40',
        fontSize: 11,
        fontWeight: 600,
        padding: '2px 8px',
        borderRadius: 6,
    },
    footer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        marginTop: 24,
        fontSize: 14,
        color: '#5e5e5e',
        cursor: 'pointer',
    },
};

/* ===== Action Card Data (Updated Colors) ===== */
const MONTHLY_CARDS = [
    {
        key: 'update',
        title: 'Update',
        desc: 'Existing products in store',
        iconBg: '#d188f3', // Purple
        iconColor: '#5C0C81',
        iconComponent: UpdateIcon,
        badge: 'most-popular',
    },
    {
        key: 'export',
        title: 'Export',
        desc: 'Products to external destination',
        iconBg: '#b7ecf9', // Light Blue
        iconColor: '#0A6177',
        iconComponent: ExportIcon,
    },
];

const NO_CHARGE_CARDS = [
    {
        key: 'bulk',
        title: 'Bulk product edit',
        desc: 'Bulk product edit in second',
        iconBg: '#88a8f3', // Blue
        iconColor: '#092972',
        iconComponent: PencilIcon,
        badge: 'new',
    },
    {
        key: 'remove',
        title: 'Remove',
        desc: 'Delete of archive unwanted products',
        iconBg: '#dfdede', // Grey
        iconColor: '#727171',
        iconComponent: TrashIcon,
    },
];

const CREDITS_CARDS = [
    {
        key: 'add',
        title: 'Add',
        desc: 'New products to store',
        iconBg: '#f4efa8', // Yellow
        iconColor: '#706910',
        iconComponent: PencilIcon,
    },
];

export default function CreateFeed() {
    const { feedLimit, totalProducts, noChargeFeedLimit, creditsFeedLimit, credits } = useLoaderData();
    const navigate = useNavigate();

    return (
        <div style={styles.page}>
            {/* Back link - Custom implementation matching Figma */}
            <Link to="/app" style={styles.backLink}>
                <BackArrowIcon /> Create new feed
            </Link>

            {/* Hero */}
            <div style={styles.hero}>
                <h1 style={styles.heroTitle}>Let's keep your inventory accurate & up to date!</h1>
                <p style={styles.heroSub}>Choose which action you'd like to perform with your products</p>
            </div>

            {/* Section 1: Monthly */}
            <div style={styles.section}>
                <div style={styles.sectionHeader}>
                    <p style={styles.sectionTitle}>Monthly</p>
                    <div style={styles.sectionMeta}>
                        <span>Feed limit {feedLimit.used} / {feedLimit.max} (max)</span>
                        <span>Total products {totalProducts.used} / {totalProducts.max.toLocaleString()} (max)</span>
                    </div>
                </div>
                <div style={styles.cardsRow}>
                    {MONTHLY_CARDS.map(card => (
                        <ActionCard key={card.key} card={card} />
                    ))}
                </div>
            </div>

            {/* Section 2: No charged applied */}
            <div style={styles.section}>
                <div style={styles.sectionHeader}>
                    <p style={styles.sectionTitle}>No charged applied</p>
                    <div style={styles.sectionMeta}>
                        <span>Feed limit {noChargeFeedLimit.used} / {noChargeFeedLimit.max} (max)</span>
                    </div>
                </div>
                <div style={styles.cardsRow}>
                    {NO_CHARGE_CARDS.map(card => (
                        <ActionCard key={card.key} card={card} />
                    ))}
                </div>
            </div>

            {/* Section 3: Credits */}
            <div style={styles.section}>
                <div style={styles.sectionHeader}>
                    <p style={styles.sectionTitle}>Credits</p>
                    <div style={styles.sectionMeta}>
                        <span>Feed limit {creditsFeedLimit.used} / {creditsFeedLimit.max} (max)</span>
                        <span>Credit(s) remaining: {credits}</span>
                    </div>
                </div>
                <div style={styles.cardsRow}>
                    {CREDITS_CARDS.map(card => (
                        <ActionCard key={card.key} card={card} />
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div style={styles.footer}>
                <span>Not sure what to choose?</span>
                <ChevronDownIcon />
            </div>
        </div>
    );
}

function ActionCard({ card }) {
    const navigate = useNavigate();

    return (
        <div
            style={styles.card}
            onClick={() => navigate("/app/connection")}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#005bd3'; e.currentTarget.style.boxShadow = '0 0 0 1px #005bd3'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
        >
            {card.badge === 'most-popular' && <span style={styles.badgeMostPopular}>Most Popular</span>}
            {card.badge === 'new' && <span style={styles.badgeNew}>New</span>}
            <div style={styles.iconCircle(card.iconBg)}>
                <card.iconComponent color={card.iconColor} />
            </div>
            <div style={styles.cardTitle}>{card.title}</div>
            <div style={styles.cardDesc}>{card.desc}</div>
        </div>
    );
}
