
// import { json } from "@remix-run/node";
import { Link, useLoaderData, useNavigate } from "@remix-run/react";
import { useState } from "react";
import dashboardStyles from "../styles/dashboard.css?url";

export const links = () => [{ rel: "stylesheet", href: dashboardStyles }];

export const loader = async ({ request }) => {
  return new Response(JSON.stringify({
    storeUrl: "xq3e02-aa",
    planName: "Trial Plan",
    planDaysLeft: 8,
    totalProducts: 9,
    maxProducts: 10000,
    credits: 0,
  }), { headers: { "Content-Type": "application/json" } });
};

/* ===== Feed data per tab ===== */
const ALL_FEEDS = [
  { id: 1, name: "file-chinh-sua", type: "Update", connection: "Upload File", status: "Ready", automatic: "No Automatic", iconType: "update" },
  { id: 2, name: "product-export-01", type: "Export", connection: "Google Sheet", status: "Ready", automatic: "No Automatic", iconType: "export" },
  { id: 3, name: "new-products-feed", type: "Add", connection: "Upload File", status: "Ready", automatic: "No Automatic", iconType: "add" },
  { id: 4, name: "bulk-edit-prices", type: "Bulk Product Edit", connection: "Upload File", status: "Ready", automatic: "No Automatic", iconType: "bulk" },
  { id: 5, name: "remove-old-items", type: "Remove", connection: "Upload File", status: "Ready", automatic: "No Automatic", iconType: "remove" },
];

/* ===== Icon Colors per feed type ===== */
const ICON_COLORS = {
  add: { bg: "#F5C518", fg: "#ffffff" },
  update: { bg: "#d187f3", fg: "#5b0c80" },
  export: { bg: "#7BC4E8", fg: "#ffffff" },
  remove: { bg: "#B5B5B5", fg: "#ffffff" },
  bulk: { bg: "#5BBF7E", fg: "#ffffff" },
};

/* ===== SVG Icons ===== */
function ExternalLinkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M15 10.833V15.833C15 16.275 14.824 16.699 14.512 17.012C14.199 17.324 13.775 17.5 13.333 17.5H4.167C3.725 17.5 3.301 17.324 2.988 17.012C2.676 16.699 2.5 16.275 2.5 15.833V6.667C2.5 6.225 2.676 5.801 2.988 5.488C3.301 5.176 3.725 5 4.167 5H9.167" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M12.5 2.5H17.5V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M8.333 11.667L17.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function ReceiptIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M15 2.5L17.5 5V17.5L15 15.833L12.5 17.5L10 15.833L7.5 17.5L5 15.833L2.5 17.5V5L5 2.5H15Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /><path d="M8.333 8.333H11.667" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /><path d="M8.333 11.667H11.667" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
  );
}

// Arrow up icon (for Update & Export)
function ArrowUpIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 20 20" fill="none"><path d="M10 16V4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 9L10 4L15 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

// Plus icon (for Add)
function PlusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 20 20" fill="none"><path d="M10 4V16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /><path d="M4 10H16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
  );
}

// Pencil icon (for Bulk Product Edit)
function PencilSmallIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 20 20" fill="none"><path d="M14.166 2.501C14.385 2.282 14.645 2.108 14.931 1.99C15.217 1.872 15.523 1.811 15.833 1.811C16.142 1.811 16.449 1.872 16.735 1.99C17.021 2.108 17.28 2.282 17.499 2.501C17.718 2.72 17.892 2.98 18.01 3.266C18.129 3.552 18.19 3.858 18.19 4.168C18.19 4.477 18.129 4.784 18.01 5.07C17.892 5.356 17.718 5.615 17.499 5.834L6.249 17.084L1.666 18.334L2.916 13.751L14.166 2.501Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

// Trash icon (for Remove)
function TrashSmallIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 20 20" fill="none"><path d="M2.5 5H17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M15.833 5V16.667C15.833 17.5 15 18.333 14.167 18.333H5.833C5 18.333 4.167 17.5 4.167 16.667V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M6.667 5V3.333C6.667 2.5 7.5 1.667 8.333 1.667H11.667C12.5 1.667 13.333 2.5 13.333 3.333V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

// Feed row upload icon
function UploadIcon({ color }) {
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><path d="M3.75 12.75V14.25C3.75 14.648 3.908 15.029 4.189 15.311C4.471 15.592 4.852 15.75 5.25 15.75H14.75C15.148 15.75 15.529 15.592 15.811 15.311C16.092 15.029 16.25 14.648 16.25 14.25V12.75" stroke={color || "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.5 7.5L10 5L12.5 7.5" stroke={color || "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 5V12.5" stroke={color || "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function ChevronDownIcon({ isOpen }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}><path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M9.167 15.833C12.849 15.833 15.833 12.849 15.833 9.167C15.833 5.485 12.849 2.5 9.167 2.5C5.485 2.5 2.5 5.485 2.5 9.167C2.5 12.849 5.485 15.833 9.167 15.833Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M17.5 17.5L13.875 13.875" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function FilterIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M2.5 5H17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M5 10H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M8.333 15H11.667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
  );
}

function EditPencilIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M14.166 2.501C14.385 2.282 14.645 2.108 14.931 1.99C15.217 1.872 15.523 1.811 15.833 1.811C16.142 1.811 16.449 1.872 16.735 1.99C17.021 2.108 17.28 2.282 17.499 2.501C17.718 2.72 17.892 2.98 18.01 3.266C18.129 3.552 18.19 3.858 18.19 4.168C18.19 4.477 18.129 4.784 18.01 5.07C17.892 5.356 17.718 5.615 17.499 5.834L6.249 17.084L1.666 18.334L2.916 13.751L14.166 2.501Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 18.333C14.602 18.333 18.333 14.602 18.333 10C18.333 5.397 14.602 1.667 10 1.667C5.398 1.667 1.667 5.397 1.667 10C1.667 14.602 5.398 18.333 10 18.333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 13.333V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 6.667H10.008" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function ThreeDotsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="4" r="1.5" fill="currentColor" /><circle cx="10" cy="10" r="1.5" fill="currentColor" /><circle cx="10" cy="16" r="1.5" fill="currentColor" /></svg>
  );
}

/* Feed icon colors per type — from Figma "Create new feed" page (node 1-2) */
const FEED_ICON_CONFIG = {
  update: {
    bg: '#d188f3',     // Purple
    icon: 'update',
    fg: '#5C0C81',
  },
  export: {
    bg: '#b7ecf9',     // Light Blue
    icon: 'export',
    fg: '#0A6177',
  },
  bulk: {
    bg: '#88a8f3',     // Blue
    icon: 'pencil',
    fg: '#092972',
  },
  remove: {
    bg: '#dfdede',     // Grey
    icon: 'trash',
    fg: '#727171',
  },
  add: {
    bg: '#f4efa8',     // Yellow
    icon: 'pencil',
    fg: '#706910',
  },
};

/* Feed icon in row — each type has its own colored circle + icon */
function FeedCircleIcon({ iconType }) {
  const config = FEED_ICON_CONFIG[iconType] || FEED_ICON_CONFIG.update;

  const icons = {
    update: (
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
        <g transform="translate(3.5, 3.5)">
          <path d="M13 2.76C13 2.95891 12.921 3.14968 12.7803 3.29033C12.6397 3.43098 12.4489 3.51 12.25 3.51C12.0511 3.51 11.8603 3.43098 11.7197 3.29033C11.579 3.14968 11.5 2.95891 11.5 2.76V2.25C11.5 2.05109 11.421 1.86032 11.2803 1.71967C11.1397 1.57902 10.9489 1.5 10.75 1.5H2.25C2.05109 1.5 1.86032 1.57902 1.71967 1.71967C1.57902 1.86032 1.5 2.05109 1.5 2.25V2.76C1.5 2.95891 1.42098 3.14968 1.28033 3.29033C1.13968 3.43098 0.948912 3.51 0.75 3.51C0.551088 3.51 0.360322 3.43098 0.21967 3.29033C0.0790177 3.14968 0 2.95891 0 2.76V2.25C0 1.65326 0.237053 1.08097 0.65901 0.65901C1.08097 0.237053 1.65326 0 2.25 0H10.75C11.3467 0 11.919 0.237053 12.341 0.65901C12.7629 1.08097 13 1.65326 13 2.25V2.76Z" fill={config.fg} />
        </g>
        <g transform="translate(6.25, 6.76)">
          <path d="M4.49953 9.24934C4.49953 9.44825 4.42052 9.63902 4.27986 9.77967C4.13921 9.92032 3.94845 9.99934 3.74953 9.99934C3.55062 9.99934 3.35986 9.92032 3.2192 9.77967C3.07855 9.63902 2.99953 9.44825 2.99953 9.24934V2.55934L1.27953 4.27934C1.20993 4.34894 1.1273 4.40415 1.03637 4.44182C0.945429 4.47949 0.847963 4.49887 0.749533 4.49887C0.651103 4.49887 0.553637 4.47949 0.462699 4.44182C0.371762 4.40415 0.289134 4.34894 0.219533 4.27934C0.149932 4.20974 0.0947226 4.12711 0.057055 4.03617C0.0193874 3.94524 -7.33362e-10 3.84777 0 3.74934C7.33362e-10 3.65091 0.0193874 3.55344 0.057055 3.46251C0.0947226 3.37157 0.149932 3.28894 0.219533 3.21934L3.21953 0.21934C3.36016 0.0788894 3.55078 0 3.74953 0C3.94828 0 4.13891 0.0788894 4.27953 0.21934L7.27953 3.21934C7.34913 3.28894 7.40434 3.37157 7.44201 3.46251C7.47968 3.55344 7.49907 3.65091 7.49907 3.74934C7.49907 3.84777 7.47968 3.94524 7.44201 4.03617C7.40434 4.12711 7.34913 4.20974 7.27953 4.27934C7.20993 4.34894 7.1273 4.40415 7.03637 4.44182C6.94543 4.47949 6.84796 4.49887 6.74953 4.49887C6.6511 4.49887 6.55364 4.47949 6.4627 4.44182C6.37176 4.40415 6.28913 4.34894 6.21953 4.27934L4.49953 2.55934V9.24934Z" fill={config.fg} />
        </g>
      </svg>
    ),
    export: (
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
        <g transform="translate(6.25, 3.5)">
          <path d="M4.49953 9.24934C4.49953 9.44825 4.42052 9.63902 4.27986 9.77967C4.13921 9.92032 3.94845 9.99934 3.74953 9.99934C3.55062 9.99934 3.35986 9.92032 3.2192 9.77967C3.07855 9.63902 2.99953 9.44825 2.99953 9.24934V2.55934L1.27953 4.27934C1.20993 4.34894 1.1273 4.40415 1.03637 4.44182C0.945429 4.47949 0.847963 4.49887 0.749533 4.49887C0.651103 4.49887 0.553637 4.47949 0.462699 4.44182C0.371762 4.40415 0.289134 4.34894 0.219533 4.27934C0.149932 4.20974 0.0947226 4.12711 0.057055 4.03617C0.0193874 3.94524 -1.46672e-09 3.84777 0 3.74934C1.46672e-09 3.65091 0.0193874 3.55344 0.057055 3.46251C0.0947226 3.37157 0.149932 3.28894 0.219533 3.21934L3.21953 0.21934C3.36016 0.0788896 3.55078 0 3.74953 0C3.94828 0 4.13891 0.0788896 4.27953 0.21934L7.27953 3.21934C7.34913 3.28894 7.40434 3.37157 7.44201 3.46251C7.47968 3.55344 7.49907 3.65091 7.49907 3.74934C7.49907 3.84777 7.47968 3.94524 7.44201 4.03617C7.40434 4.12711 7.34913 4.20974 7.27953 4.27934C7.20993 4.34894 7.1273 4.40415 7.03637 4.44182C6.94543 4.47949 6.84796 4.49887 6.74953 4.49887C6.6511 4.49887 6.55364 4.47949 6.4627 4.44182C6.37176 4.40415 6.28913 4.34894 6.21953 4.27934L4.49953 2.55934V9.24934Z" fill={config.fg} />
        </g>
        <g transform="translate(3.5, 13)">
          <path d="M13 0.75C13 0.551088 12.921 0.360323 12.7803 0.21967C12.6397 0.079018 12.4489 0 12.25 0C12.0511 0 11.8603 0.079018 11.7197 0.21967C11.579 0.360323 11.5 0.551088 11.5 0.75V1.51C11.5 1.70891 11.421 1.89968 11.2803 2.04033C11.1397 2.18098 10.9489 2.26 10.75 2.26H2.25C2.05109 2.26 1.86032 2.18098 1.71967 2.04033C1.57902 1.89968 1.5 1.70891 1.5 1.51V0.75C1.5 0.551088 1.42098 0.360323 1.28033 0.21967C1.13968 0.079018 0.948912 0 0.75 0C0.551088 0 0.360322 0.079018 0.21967 0.21967C0.0790177 0.360323 0 0.551088 0 0.75V1.51C0 2.10674 0.237053 2.67903 0.65901 3.10099C1.08097 3.52295 1.65326 3.76 2.25 3.76H10.75C11.3467 3.76 11.919 3.52295 12.341 3.10099C12.7629 2.67903 13 2.10674 13 1.51V0.75Z" fill={config.fg} />
        </g>
      </svg>
    ),
    pencil: (
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
        <g transform="translate(3.5, 3.55)">
          <path fillRule="evenodd" clipRule="evenodd" d="M12.155 0.789109C11.9048 0.538931 11.6078 0.340479 11.281 0.205083C10.9541 0.0696875 10.6038 0 10.25 0C9.89621 0 9.54588 0.0696875 9.21902 0.205083C8.89215 0.340479 8.59516 0.538931 8.345 0.789109L7.746 1.38811L7.737 1.37911L6.677 2.43911L6.686 2.44911L0.806 8.32911C0.290209 8.84461 0.000288342 9.54387 0 10.2731V12.1951C0 12.394 0.0790177 12.5848 0.21967 12.7254C0.360322 12.8661 0.551088 12.9451 0.75 12.9451H2.672C3.40123 12.9448 4.1005 12.6549 4.616 12.1391L12.156 4.59911C12.4062 4.34895 12.6046 4.05195 12.74 3.72509C12.8754 3.39823 12.9451 3.0479 12.9451 2.69411C12.9451 2.34031 12.8754 1.98999 12.74 1.66312C12.6046 1.33626 12.4062 1.03927 12.156 0.789109H12.155ZM7.746 3.50911L1.866 9.38911C1.74993 9.50521 1.65787 9.64303 1.59507 9.7947C1.53228 9.94638 1.49997 10.1089 1.5 10.2731V11.4451H2.672C3.003 11.4451 3.322 11.3131 3.555 11.0791L9.435 5.19911L7.746 3.50911ZM10.496 4.13811L11.095 3.53911C11.3043 3.31207 11.4176 3.01289 11.4114 2.70418C11.4051 2.39546 11.2796 2.10114 11.0613 1.8828C10.843 1.66447 10.5486 1.53903 10.2399 1.53275C9.93122 1.52647 9.63204 1.63983 9.405 1.84911L8.807 2.44911L10.496 4.13811Z" fill={config.fg} />
        </g>
      </svg>
    ),
    trash: (
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
        <g transform="translate(10.75, 8.25)">
          <path d="M0.75 0C0.948912 0 1.13968 0.0790175 1.28033 0.21967C1.42098 0.360322 1.5 0.551088 1.5 0.75V5C1.5 5.19891 1.42098 5.38968 1.28033 5.53033C1.13968 5.67098 0.948912 5.75 0.75 5.75C0.551088 5.75 0.360323 5.67098 0.21967 5.53033C0.079018 5.38968 0 5.19891 0 5V0.75C0 0.551088 0.079018 0.360322 0.21967 0.21967C0.360323 0.0790175 0.551088 0 0.75 0Z" fill={config.fg} />
        </g>
        <g transform="translate(7.75, 8.25)">
          <path d="M1.5 0.75C1.5 0.551088 1.42098 0.360322 1.28033 0.21967C1.13968 0.0790175 0.948912 0 0.75 0C0.551088 0 0.360322 0.0790175 0.21967 0.21967C0.0790175 0.360322 0 0.551088 0 0.75V5C0 5.19891 0.0790175 5.38968 0.21967 5.53033C0.360322 5.67098 0.551088 5.75 0.75 5.75C0.948912 5.75 1.13968 5.67098 1.28033 5.53033C1.42098 5.38968 1.5 5.19891 1.5 5V0.75Z" fill={config.fg} />
        </g>
        <g transform="translate(3.5, 2.5)">
          <path fillRule="evenodd" clipRule="evenodd" d="M3.75 2.75C3.75 2.02065 4.03973 1.32118 4.55546 0.805456C5.07118 0.289731 5.77065 0 6.5 0C7.22935 0 7.92882 0.289731 8.44454 0.805456C8.96027 1.32118 9.25 2.02065 9.25 2.75H12.25C12.4489 2.75 12.6397 2.82902 12.7803 2.96967C12.921 3.11032 13 3.30109 13 3.5C13 3.69891 12.921 3.88968 12.7803 4.03033C12.6397 4.17098 12.4489 4.25 12.25 4.25H11.5V9.7C11.5 11.38 11.5 12.22 11.173 12.862C10.8854 13.4265 10.4265 13.8854 9.862 14.173C9.22 14.5 8.38 14.5 6.7 14.5H6.3C4.62 14.5 3.78 14.5 3.138 14.173C2.57354 13.8854 2.11462 13.4265 1.827 12.862C1.5 12.22 1.5 11.38 1.5 9.7V4.25H0.75C0.551088 4.25 0.360322 4.17098 0.21967 4.03033C0.0790177 3.88968 0 3.69891 0 3.5C0 3.30109 0.0790177 3.11032 0.21967 2.96967C0.360322 2.82902 0.551088 2.75 0.75 2.75H3.75ZM5.25 2.75C5.25 2.41848 5.3817 2.10054 5.61612 1.86612C5.85054 1.6317 6.16848 1.5 6.5 1.5C6.83152 1.5 7.14946 1.6317 7.38388 1.86612C7.6183 2.10054 7.75 2.41848 7.75 2.75H5.25ZM3 4.25H10V9.7C10 10.565 9.999 11.123 9.964 11.548C9.931 11.956 9.874 12.107 9.836 12.181C9.69224 12.463 9.46297 12.6922 9.181 12.836C9.107 12.874 8.956 12.931 8.548 12.964C8.123 12.999 7.565 13 6.7 13H6.3C5.435 13 4.877 12.999 4.452 12.964C4.044 12.931 3.893 12.874 3.819 12.836C3.53666 12.6924 3.30702 12.4631 3.163 12.181C3.126 12.107 3.069 11.956 3.036 11.548C3.001 11.123 3 10.565 3 9.7V4.25Z" fill={config.fg} />
        </g>
      </svg>
    ),
  };

  return (
    <div className="db-feed-icon-circle" style={{ background: config.bg }}>
      {icons[config.icon]}
    </div>
  );
}

/* TextField component */
function TextField({ text }) {
  return (
    <div className="db-textfield">
      <span className="db-textfield__text">{text}</span>
    </div>
  );
}

/* ===== TABS CONFIG (no icons per Figma) ===== */
const TABS = [
  { key: "all", label: "All" },
  { key: "add", label: "Add" },
  { key: "update", label: "Update" },
  { key: "export", label: "Export" },
  { key: "remove", label: "Remove" },
  { key: "bulk", label: "Bulk Edit" },
];

/* ===== Main Dashboard ===== */
export default function Dashboard() {
  const { storeUrl, planName, planDaysLeft, totalProducts, maxProducts, credits } = useLoaderData();
  const [activeTab, setActiveTab] = useState("all");
  const [expandedFeedId, setExpandedFeedId] = useState(null);
  const navigate = useNavigate();

  // Filter feeds by active tab
  const filteredFeeds = activeTab === "all"
    ? ALL_FEEDS
    : ALL_FEEDS.filter(f => f.iconType === activeTab);

  return (
    <div className="db-page">
      {/* HEADER */}
      <div className="db-header">
        <h1 className="db-header__title">Dashboard</h1>
        <button className="db-btn-primary" onClick={() => navigate('/app/create-feed')}>
          Create new feed
        </button>
      </div>

      {/* 5 STATUS CARDS */}
      <div className="db-status-row">
        <div className="db-status-card">
          <div className="db-status-card__label-row">
            <p className="db-status-card__label">Store name</p>
          </div>
          <div className="db-status-card__value-row">
            <span className="db-status-card__value db-status-card__value--link">{storeUrl}</span>
            <a href={`https://${storeUrl}.myshopify.com`} target="_blank" rel="noopener noreferrer" className="db-status-card__icon"><ExternalLinkIcon /></a>
          </div>
        </div>

        <div className="db-status-card">
          <div className="db-status-card__label-row">
            <p className="db-status-card__label">Current plan:</p>
          </div>
          <div className="db-status-card__value-row">
            <span className="db-status-card__value">{planName} – {planDaysLeft} day(s) left</span>
          </div>
        </div>

        <div className="db-status-card">
          <div className="db-status-card__label-row">
            <p className="db-status-card__label">Total products:</p>
          </div>
          <div className="db-status-card__value-row">
            <span className="db-status-card__value">{totalProducts} / {maxProducts.toLocaleString()} (max)</span>
          </div>
        </div>

        <div className="db-status-card">
          <div className="db-status-card__label-row">
            <p className="db-status-card__label">Creadit(s)</p>
          </div>
          <div className="db-status-card__value-row">
            <span className="db-status-card__value">{credits}</span>
          </div>
        </div>

        <div className="db-status-card db-status-card--billing">
          <div className="db-status-card__label-row">
            <span className="db-status-card__icon"><ReceiptIcon /></span>
          </div>
          <div className="db-status-card__value-row">
            <Link to="/app/billing" className="db-status-card__value db-status-card__value--link">View Billing</Link>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT CARD */}
      <div className="db-main-content">
        {/* Toolbar */}
        <div className="db-toolbar__row">
          <div className="db-tabs">
            {TABS.map(tab => (
              <button
                key={tab.key}
                className={`db-tab ${activeTab === tab.key ? 'db-tab--active' : ''}`}
                onClick={() => { setActiveTab(tab.key); setExpandedFeedId(null); }}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="db-toolbar__actions">
            <div className="db-search-wrapper">
              <div className="db-search-icon"><SearchIcon /></div>
              <input type="text" className="db-search-input" placeholder="Search" />
            </div>
            <button className="db-btn-filter"><FilterIcon /></button>
          </div>
        </div>

        {/* Feed Table */}
        <div className="db-feed-table">
          {/* Table Header */}
          <div className="db-table-header">
            <div className="db-feed-col-header">Feed Name</div>
            <div className="db-feed-col-header">Connection</div>
            <div className="db-feed-col-header">Status</div>
            <div className="db-feed-col-header">Automatic</div>
          </div>

          {/* Feed Rows */}
          {filteredFeeds.map((feed, index) => (
            <FeedItem
              key={feed.id}
              feed={feed}
              index={index}
              isExpanded={expandedFeedId === feed.id}
              onToggle={() => setExpandedFeedId(expandedFeedId === feed.id ? null : feed.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===== Feed Item ===== */
function FeedItem({ feed, index, isExpanded, onToggle }) {
  // Figma pattern: 1st row=white, 2nd=grey, 3rd=white...
  const rowBg = index % 2 === 0 ? 'db-feed-row--white' : 'db-feed-row--grey';
  // When expanded, use grey bg with top-only border-radius (connects to expanded section below)
  const expandedRowClass = isExpanded ? 'db-feed-row--grey db-feed-row--expanded' : rowBg;

  return (
    <>
      {/* Row — always rendered */}
      <div className={`db-feed-row ${expandedRowClass}`} onClick={onToggle}>
        <div className="db-feed-col--chevron"><ChevronDownIcon isOpen={isExpanded} /></div>
        <div className="db-feed-cols">
          <div className="db-feed-col--name">
            <FeedCircleIcon iconType={feed.iconType} />
            <div className="db-feed-text-group">
              <span className="db-feed-title">{feed.name}</span>
              <span className="db-feed-subtitle">{feed.type}</span>
            </div>
          </div>
          <div className="db-feed-col">{feed.connection}</div>
          <div className="db-feed-col"><span className="db-badge">{feed.status}</span></div>
          <div className="db-feed-col">{feed.automatic}</div>
        </div>
        {!isExpanded && <div className="db-feed-col--menu"><ThreeDotsIcon /></div>}
      </div>

      {/* Expanded detail section — only when expanded, no top border-radius */}
      {isExpanded && (
        <div className="db-feed-expanded">
          {/* 3-Column Cards */}
          <div className="db-detail-cols">
            {/* Matching column */}
            <div className="db-detail-card">
              <div className="db-detail-card__header">
                <span className="db-detail-card__title">Matching column (1)</span>
                <button className="db-detail-card__edit">Edit <EditPencilIcon /></button>
              </div>
              <div className="db-detail-card__body">
                <div style={{ fontSize: 14, color: '#303030' }}>SKU (Variant's SKU)</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
                  <span className="db-detail-big-number">10</span>
                  <span className="db-detail-sub-label">Product key separator</span>
                </div>
                <div className="db-banner">
                  <div className="db-banner__icon"><InfoIcon /></div>
                  <div className="db-banner__text">Update duplicate product with same product identifier</div>
                </div>
              </div>
            </div>

            {/* Filter */}
            <div className="db-detail-card">
              <div className="db-detail-card__header">
                <span className="db-detail-card__title">Filter</span>
                <button className="db-detail-card__edit">Edit <EditPencilIcon /></button>
              </div>
              <div className="db-detail-card__body">
                <div className="db-detail-filter-label">Store product filter:</div>
                <div className="db-detail-filter-row">
                  <TextField text="Published" />
                  <span className="db-detail-equa">equa to</span>
                  <TextField text="Any" />
                </div>
              </div>
            </div>

            {/* Advanced settings */}
            <div className="db-detail-card">
              <div className="db-detail-card__header">
                <span className="db-detail-card__title">Advanced settings (0)</span>
                <button className="db-detail-card__edit">Edit <EditPencilIcon /></button>
              </div>
              <div className="db-detail-card__body">
                <div className="db-detail-filter-row">
                  <TextField text="Auto publish product" />
                  <span className="db-detail-equa">equa to</span>
                  <TextField text="No action" />
                </div>
                <div className="db-detail-filter-row">
                  <TextField text="Auto unpublish / archive" />
                  <span className="db-detail-equa">equa to</span>
                  <TextField text="No action" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
