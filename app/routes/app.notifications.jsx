

import { useState, useCallback, useEffect } from "react";
import { json } from "@remix-run/node";
import { useLoaderData, useSubmit, useNavigation } from "@remix-run/react";
import { SaveBar } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";
import db from "../db.server";
import dashboardStyles from "../styles/dashboard.css?url";


export const links = () => [{ rel: "stylesheet", href: dashboardStyles }];

export const loader = async ({ request }) => {
    const { session } = await authenticate.admin(request);
    let settings = await db.settings.findUnique({
        where: { shop: session.shop },
    });

    if (!settings) {
        settings = {
            shop: session.shop,
            email: "",
            language: "English",
            dailySummary: true,
            syncSuccess: true,
            syncFailure: true,
            lowCredit: true,
            newFeatures: false,
            lowStock: false,
            backInStock: true,
            quantityZero: true,
            transactions: true,
            milestone: true,
        };
    }

    return json({ settings });
};

export const action = async ({ request }) => {
    const { session } = await authenticate.admin(request);
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    // Convert checkboxes/strings to booleans and strings
    // Note: useSubmit serializes booleans as strings "true"/"false" or omits them if unchecked (if using native form)
    // But here we are submitting a JSON object via useSubmit(settings, { method: "post", encType: "application/json" }) 
    // Wait, useSubmit by default sends FormData. 
    // Let's check how we submit.
    // We are passing `settings` object to submit. 
    // This will be serialized to FormData where keys are paths.
    // BUT simply: let's parse the values correctly.

    // Debug logging
    console.log("Saving settings for shop:", session.shop);
    console.log("Received data:", data);

    const settings = {
        shop: session.shop,
        email: data.email,
        language: data.language,
        dailySummary: String(data.dailySummary) === "true",
        syncSuccess: String(data.syncSuccess) === "true",
        syncFailure: String(data.syncFailure) === "true",
        lowCredit: String(data.lowCredit) === "true",
        newFeatures: String(data.newFeatures) === "true",
        lowStock: String(data.lowStock) === "true",
        backInStock: String(data.backInStock) === "true",
        quantityZero: String(data.quantityZero) === "true",
        transactions: String(data.transactions) === "true",
        milestone: String(data.milestone) === "true",
    };

    console.log("Parsed settings:", settings);

    await db.settings.upsert({
        where: { shop: session.shop },
        update: settings,
        create: settings,
    });

    return json({ status: "success" });
};

/* ===== SVGs (Matches Figma) ===== */
const SwitchOnIcon = () => (
    <svg width="32" height="16" viewBox="0 0 32 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="Switch">
            <path d="M0 8C0 3.58172 3.58172 0 8 0H24C28.4183 0 32 3.58172 32 8V8C32 12.4183 28.4183 16 24 16H8C3.58172 16 0 12.4183 0 8V8Z" fill="#303030" />
            <circle id="Switch_2" cx="24" cy="8" r="4" fill="white" />
        </g>
    </svg>
);

const SwitchOffIcon = () => (
    <svg width="32" height="16" viewBox="0 0 32 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="Switch">
            <mask id="path-1-inside-1_381_1860" fill="white">
                <path d="M0 8C0 3.58172 3.58172 0 8 0H24C28.4183 0 32 3.58172 32 8V8C32 12.4183 28.4183 16 24 16H8C3.58172 16 0 12.4183 0 8V8Z" />
            </mask>
            <path d="M0 8C0 3.58172 3.58172 0 8 0H24C28.4183 0 32 3.58172 32 8V8C32 12.4183 28.4183 16 24 16H8C3.58172 16 0 12.4183 0 8V8Z" fill="white" />
            <path d="M0 8M32 8M32 8M0 8M8 0V0.66H24V0V-0.66H8V0ZM32 8M24 16V15.34H8V16V16.66H24V16ZM0 8M8 16V15.34C3.94623 15.34 0.66 12.0538 0.66 8H0H-0.66C-0.66 12.7828 3.21721 16.66 8 16.66V16ZM32 8H31.34C31.34 12.0538 28.0538 15.34 24 15.34V16V16.66C28.7828 16.66 32.66 12.7828 32.66 8H32ZM24 0V0.66C28.0538 0.66 31.34 3.94623 31.34 8H32H32.66C32.66 3.21721 28.7828 -0.66 24 -0.66V0ZM8 0V-0.66C3.21721 -0.66 -0.66 3.21721 -0.66 8H0H0.66C0.66 3.94623 3.94623 0.66 8 0.66V0Z" fill="#8A8A8A" mask="url(#path-1-inside-1_381_1860)" />
            <circle id="Switch_2" cx="8" cy="8" r="4" fill="#8A8A8A" />
        </g>
    </svg>
);

const ArrowRightIcon = () => (
    <svg width="20" height="20" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M0 4.74953C0 4.55062 0.0790177 4.35986 0.21967 4.2192C0.360322 4.07855 0.551088 3.99953 0.75 3.99953H10.44L7.72 1.27953C7.6504 1.20993 7.59519 1.1273 7.55752 1.03637C7.51985 0.945429 7.50047 0.847963 7.50047 0.749533C7.50047 0.651103 7.51985 0.553637 7.55752 0.462699C7.59519 0.371762 7.6504 0.289134 7.72 0.219533C7.7896 0.149933 7.87223 0.0947223 7.96317 0.0570548C8.0541 0.0193872 8.15157 -7.33362e-10 8.25 0C8.34843 7.33361e-10 8.4459 0.0193872 8.53683 0.0570548C8.62777 0.0947223 8.7104 0.149933 8.78 0.219533L12.78 4.21953C12.9205 4.36016 12.9993 4.55078 12.9993 4.74953C12.9993 4.94828 12.9205 5.13891 12.78 5.27953L8.78 9.27953C8.7104 9.34913 8.62777 9.40434 8.53683 9.44201C8.4459 9.47968 8.34843 9.49907 8.25 9.49907C8.15157 9.49907 8.0541 9.47968 7.96317 9.44201C7.87223 9.40434 7.7896 9.34913 7.72 9.27953C7.6504 9.20993 7.59519 9.1273 7.55752 9.03637C7.51985 8.94543 7.50047 8.84796 7.50047 8.74953C7.50047 8.6511 7.51985 8.55364 7.55752 8.4627C7.59519 8.37176 7.6504 8.28913 7.72 8.21953L10.44 5.49953H0.75C0.551088 5.49953 0.360322 5.42052 0.21967 5.27986C0.0790177 5.13921 0 4.94845 0 4.74953Z" fill="white" />
    </svg>
);

/* ===== Styles (Matches Figma 100%) ===== */
const styles = {
    page: {
        background: '#f3f3f3',
        minHeight: '100vh',
        padding: '80px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '40px',
        fontFamily: "'Inter', sans-serif",
    },
    header: {
        width: '100%',
        maxWidth: '1200px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    titleWrapper: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        height: '32px',
    },
    title: {
        fontSize: '24px',
        fontWeight: 600,
        lineHeight: '32px',
        color: '#303030',
        margin: 0,
        letterSpacing: '-0.2px',
    },
    nextButton: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4px', // increased gap slightly
        padding: '6px 12px',
        borderRadius: '8px',
        background: 'linear-gradient(90deg, #303030 0%, #303030 100%)',
        backgroundImage: 'linear-gradient(rgba(48, 48, 48, 0) 63.532%, rgba(255, 255, 255, 0.15) 100%), linear-gradient(90deg, #303030 0%, #303030 100%)',
        boxShadow: 'inset 0px -1px 0px 1px rgba(0,0,0,0.8), inset 0px 0px 0px 1px #303030, inset 0px 0.5px 0px 1.5px rgba(255,255,255,0.25)',
        border: 'none',
        cursor: 'pointer',
        color: 'white',
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '16px',
        minWidth: '60px',
    },
    // nextButtonIcon style removed as we'll inline or simplify
    card: {
        width: '100%',
        maxWidth: '1200px',
        background: '#ffffff',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0px 5px 5px 0px rgba(0,0,0,0.03), 0px 3px 3px 0px rgba(0,0,0,0.02), 0px 2px 2px 0px rgba(0,0,0,0.02), 0px 1px 1px 0px rgba(0,0,0,0.03), 0px 0.5px 0.5px 0px rgba(0,0,0,0.04), 0px 0px 0px 0px rgba(0,0,0,0.06)',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
    },
    fieldContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        width: '100%',
    },
    fieldLabel: {
        fontSize: '13px',
        fontWeight: 400,
        lineHeight: '20px',
        color: '#303030', // s-text-base
    },
    inputWrapper: {
        background: '#ffffff',
        border: '0.66px solid #8a8a8a', // s-forms-border
        borderRadius: '8px',
        padding: '6px 12px',
        display: 'flex',
        alignItems: 'flex-start',
        overflow: 'hidden',
    },
    input: {
        width: '100%',
        border: 'none',
        outline: 'none',
        fontSize: '13px',
        lineHeight: '20px',
        color: '#616161', // s-text-subdued
        padding: 0,
        background: 'transparent',
    },
    fieldHelper: {
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '16px',
        color: '#616161', // s-text-subdued
        margin: 0,
    },
    gridContainer: {
        display: 'flex',
        gap: '12px',
        width: '100%',
        alignItems: 'flex-start',
    },
    column: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    switchContainer: {
        display: 'flex',
        gap: '8px',
        alignItems: 'flex-start',
        cursor: 'pointer',
        userSelect: 'none', // Prevent text selection on click
    },
    switchIcon: {
        width: '32px',
        height: '16px',
        flexShrink: 0,
        marginTop: '2px',
    },
    switchLabelContainer: {
        display: 'flex',
        flexDirection: 'column',
        paddingTop: '0px',
    },
    switchLabel: {
        fontSize: '13px',
        fontWeight: 400,
        lineHeight: '20px',
        color: '#303030',
        margin: 0,
    },
    switchDescription: {
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '16px',
        color: '#616161',
        whiteSpace: 'pre-line',
    },
};

/* ===== Components ===== */
function Switch({ label, description, checked, onChange }) {
    return (
        <div style={styles.switchContainer} onClick={() => onChange(!checked)}>
            <div style={styles.switchIcon}>
                {checked ? <SwitchOnIcon /> : <SwitchOffIcon />}
            </div>
            <div style={styles.switchLabelContainer}>
                <p style={styles.switchLabel}>{label}</p>
                {description && <p style={styles.switchDescription}>{description}</p>}
            </div>
        </div>
    );
}

function TextField({ label, value, placeholder, helper, onChange }) {
    return (
        <div style={styles.fieldContainer}>
            {label && <label style={styles.fieldLabel}>{label}</label>}
            <div style={styles.inputWrapper}>
                <input
                    type="text"
                    defaultValue={value}
                    // Note: In controlled component, we should strictly use value.
                    // But to avoid cursor jumping issues with simple implementation, defaultValue + key usually works.
                    // However, we want to update state on change.
                    // If we use 'value', we must ensure onChange updates state immediately.
                    // Since we have local state 'settings', we can use 'value'.
                    // Let's switch to fully controlled to be safe.
                    value={value || ""}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    style={styles.input}
                />
            </div>
            {helper && <p style={styles.fieldHelper}>{helper}</p>}
        </div>
    );
}

export default function Notifications() {
    const { settings: initialSettings } = useLoaderData();
    const [settings, setSettings] = useState(initialSettings);
    const [isDirty, setIsDirty] = useState(false);
    const submit = useSubmit();
    const navigation = useNavigation();

    const isSaving = navigation.state === "submitting";

    // Sync local state with loader data when it changes (e.g. after save)
    useEffect(() => {
        setSettings(initialSettings);
    }, [initialSettings]);

    const handleChange = useCallback((key, value) => {
        setSettings(prev => {
            const newSettings = { ...prev, [key]: value };
            return newSettings;
        });
        setIsDirty(true);
    }, []);

    const handleSave = () => {
        submit(settings, {
            method: "post",
        });
        // Optimistic update - isDirty will be reset by re-render or useEffect, 
        // but setting false here prevents flickering if loader is fast? 
        // Actually, better to wait for loader, but for UX responsiveness:
        setIsDirty(false);
    };

    const handleDiscard = () => {
        setSettings(initialSettings);
        setIsDirty(false);
    };

    return (
        <div style={styles.page}>
            {isDirty && (
                <SaveBar id="my-save-bar">
                    <button variant="primary" onClick={handleSave} disabled={isSaving}>Save</button>
                    <button onClick={handleDiscard}>Discard</button>
                </SaveBar>
            )}

            {/* Header */}
            <div style={styles.header}>
                <div style={styles.titleWrapper}>
                    <h1 style={styles.title}>Notification</h1>
                </div>
                <button style={styles.nextButton}>
                    Next
                    <ArrowRightIcon />
                </button>
            </div>

            {/* Main Card */}
            <div style={styles.card}>

                {/* Inputs: Controlled mode */}
                <div style={styles.fieldContainer}>
                    <label style={styles.fieldLabel}>Notification</label>
                    <div style={styles.inputWrapper}>
                        <input
                            type="text"
                            value={settings.email || ""}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="Notification"
                            style={styles.input}
                        />
                    </div>
                    <p style={styles.fieldHelper}>Support multiple emails, separated by comma. eg a@a.com, b@b.com</p>
                </div>

                <div style={styles.fieldContainer}>
                    <label style={styles.fieldLabel}>Notification email language</label>
                    <div style={styles.inputWrapper}>
                        <input
                            type="text"
                            value={settings.language || ""}
                            onChange={(e) => handleChange("language", e.target.value)}
                            placeholder="English"
                            style={styles.input}
                        />
                    </div>
                </div>

                {/* Switch Grid */}
                <div style={styles.gridContainer}>
                    {/* Left Column */}
                    <div style={styles.column}>
                        <Switch label="Daily summary email" checked={settings.dailySummary} onChange={(val) => handleChange("dailySummary", val)} />
                        <Switch label="Sync success" checked={settings.syncSuccess} onChange={(val) => handleChange("syncSuccess", val)} />
                        <Switch label="Sync failure" checked={settings.syncFailure} onChange={(val) => handleChange("syncFailure", val)} />
                        <Switch label="Low credit alert (less than 10)" checked={settings.lowCredit} onChange={(val) => handleChange("lowCredit", val)} />
                        <Switch label="New features and special offers" checked={settings.newFeatures} onChange={(val) => handleChange("newFeatures", val)} />
                    </div>

                    {/* Right Column */}
                    <div style={styles.column}>
                        <Switch
                            label="Low stock alert."
                            description="Low stock level that has been set to each update product feed"
                            checked={settings.lowStock}
                            onChange={(val) => handleChange("lowStock", val)}
                        />
                        <Switch
                            label="Back in stock alert."
                            description="Products that are back in stock from each update feed"
                            checked={settings.backInStock}
                            onChange={(val) => handleChange("backInStock", val)}
                        />
                        <Switch
                            label="Quantity zero alert"
                            description="When update stops reaching the threshold selected in Advanced"
                            checked={settings.quantityZero}
                            onChange={(val) => handleChange("quantityZero", val)}
                        />
                        <Switch
                            label="Transactions"
                            description="Events such as subscriptions, uninstalls, important updates etc"
                            checked={settings.transactions}
                            onChange={(val) => handleChange("transactions", val)}
                        />
                        <Switch
                            label="Milestone"
                            description="Special reminders such as first time usage and account inactivity"
                            checked={settings.milestone}
                            onChange={(val) => handleChange("milestone", val)}
                        />
                    </div>
                </div>

            </div>
        </div>
    );
}
