var _a;
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { PassThrough } from "stream";
import { renderToPipeableStream } from "react-dom/server";
import { RemixServer, Meta, Links, Outlet, ScrollRestoration, Scripts, useLoaderData, Link, useSubmit, useNavigation, useNavigate } from "@remix-run/react";
import { createReadableStreamFromReadable, redirect, json } from "@remix-run/node";
import { isbot } from "isbot";
import "@shopify/shopify-app-remix/adapters/node";
import "dotenv/config";
import { shopifyApp, AppDistribution, ApiVersion } from "@shopify/shopify-app-remix/server";
import { PrismaSessionStorage } from "@shopify/shopify-app-session-storage-prisma";
import { PrismaClient } from "@prisma/client";
import { AppProvider } from "@shopify/shopify-app-remix/react";
import { NavMenu, SaveBar } from "@shopify/app-bridge-react";
import { useState, useEffect, useCallback } from "react";
if (process.env.NODE_ENV !== "production") {
  if (!global.prismaGlobal) {
    global.prismaGlobal = new PrismaClient();
  }
}
console.log("db.server.js: Initializing Prisma Client...");
const prisma = global.prismaGlobal ?? new PrismaClient();
console.log("db.server.js: Prisma Client initialized.");
console.log("shopify.server.js: Initializing Shopify App...");
const shopify = shopifyApp({
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecretKey: process.env.SHOPIFY_API_SECRET || "",
  apiVersion: ApiVersion.January25,
  scopes: (_a = process.env.SCOPES) == null ? void 0 : _a.split(","),
  appUrl: process.env.SHOPIFY_APP_URL || "",
  authPathPrefix: "/auth",
  sessionStorage: new PrismaSessionStorage(prisma),
  distribution: AppDistribution.AppStore,
  future: {
    unstable_newEmbeddedAuthStrategy: true,
    removeRest: true
  },
  ...process.env.SHOP_CUSTOM_DOMAIN ? { customShopDomains: [process.env.SHOP_CUSTOM_DOMAIN] } : {}
});
ApiVersion.January25;
const addDocumentResponseHeaders = shopify.addDocumentResponseHeaders;
const authenticate = shopify.authenticate;
shopify.unauthenticated;
shopify.login;
shopify.registerWebhooks;
shopify.sessionStorage;
const streamTimeout = 5e3;
async function handleRequest(request, responseStatusCode, responseHeaders, remixContext) {
  addDocumentResponseHeaders(request, responseHeaders);
  const userAgent = request.headers.get("user-agent");
  const callbackName = isbot(userAgent ?? "") ? "onAllReady" : "onShellReady";
  return new Promise((resolve, reject) => {
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(RemixServer, { context: remixContext, url: request.url }),
      {
        [callbackName]: () => {
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
          pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          console.error(error);
        }
      }
    );
    setTimeout(abort, streamTimeout + 1e3);
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
function App$1() {
  return /* @__PURE__ */ jsxs("html", { children: [
    /* @__PURE__ */ jsxs("head", { children: [
      /* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
      /* @__PURE__ */ jsx("meta", { name: "viewport", content: "width=device-width,initial-scale=1" }),
      /* @__PURE__ */ jsx("link", { rel: "preconnect", href: "https://cdn.shopify.com/" }),
      /* @__PURE__ */ jsx(
        "link",
        {
          rel: "stylesheet",
          href: "https://cdn.shopify.com/static/fonts/inter/v4/styles.css"
        }
      ),
      /* @__PURE__ */ jsx(Meta, {}),
      /* @__PURE__ */ jsx(Links, {})
    ] }),
    /* @__PURE__ */ jsxs("body", { children: [
      /* @__PURE__ */ jsx(Outlet, {}),
      /* @__PURE__ */ jsx(ScrollRestoration, {}),
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: App$1
}, Symbol.toStringTag, { value: "Module" }));
const loader$9 = async ({ request }) => {
  return null;
};
const action$4 = async ({ request }) => {
  return null;
};
function Auth() {
  return /* @__PURE__ */ jsx("div", { children: "Auth" });
}
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$4,
  default: Auth,
  loader: loader$9
}, Symbol.toStringTag, { value: "Module" }));
const action$3 = async ({ request }) => {
  const { topic, shop, payload, admin } = await authenticate.webhook(request);
  switch (topic) {
    case "CUSTOMERS_DATA_REQUEST":
    case "CUSTOMERS_REDACT":
    case "SHOP_REDACT":
      console.log(`Received GDPR webhook: ${topic} for ${shop}`);
      break;
    default:
      console.log(`Received ${topic} webhook for ${shop}`);
  }
  return new Response("OK", { status: 200 });
};
const route2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$3
}, Symbol.toStringTag, { value: "Module" }));
const action$2 = async ({ request }) => {
  const { payload, session, topic, shop } = await authenticate.webhook(request);
  console.log(`Received ${topic} webhook for ${shop}`);
  const current = payload.current;
  if (session) {
    await prisma.session.update({
      where: {
        id: session.id
      },
      data: {
        scope: current.toString()
      }
    });
  }
  return new Response();
};
const route3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$2
}, Symbol.toStringTag, { value: "Module" }));
const action$1 = async ({ request }) => {
  const { shop, session, topic } = await authenticate.webhook(request);
  console.log(`Received ${topic} webhook for ${shop}`);
  if (session) {
    await prisma.session.deleteMany({ where: { shop } });
  }
  return new Response();
};
const route4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action: action$1
}, Symbol.toStringTag, { value: "Module" }));
const loader$8 = async ({ request }) => {
  const url = new URL(request.url);
  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }
  return null;
};
function Index() {
  return null;
}
const route5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index,
  loader: loader$8
}, Symbol.toStringTag, { value: "Module" }));
const loader$7 = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};
const route6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  loader: loader$7
}, Symbol.toStringTag, { value: "Module" }));
const polarisStyles = "/assets/styles-CV7GIAUv.css";
const links$5 = () => [{ rel: "stylesheet", href: polarisStyles }];
const loader$6 = async ({ request }) => {
  console.log("--> Loading App Route");
  console.log("--> API KEY from env:", process.env.SHOPIFY_API_KEY);
  return { apiKey: process.env.SHOPIFY_API_KEY || "" };
};
function App() {
  const { apiKey } = useLoaderData();
  return /* @__PURE__ */ jsxs(AppProvider, { isEmbeddedApp: true, apiKey, children: [
    /* @__PURE__ */ jsxs(NavMenu, { children: [
      /* @__PURE__ */ jsx(Link, { to: "/app", rel: "home", children: "Dashboard" }),
      /* @__PURE__ */ jsx(Link, { to: "/app/notifications", children: "Notification" }),
      /* @__PURE__ */ jsx(Link, { to: "/app/account", children: "Manage account" }),
      /* @__PURE__ */ jsx(Link, { to: "/app/billing", children: "Billing" })
    ] }),
    /* @__PURE__ */ jsx(Outlet, {})
  ] });
}
function ErrorBoundary() {
  return /* @__PURE__ */ jsx("div", { children: "Error" });
}
const headers = (headersArgs) => {
  return {};
};
const route7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ErrorBoundary,
  default: App,
  headers,
  links: links$5,
  loader: loader$6
}, Symbol.toStringTag, { value: "Module" }));
const dashboardStyles = "/assets/dashboard-D3nNpX39.css";
const links$4 = () => [{ rel: "stylesheet", href: dashboardStyles }];
const loader$5 = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  let settings = await prisma.settings.findUnique({
    where: { shop: session.shop }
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
      milestone: true
    };
  }
  return json({ settings });
};
const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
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
    milestone: String(data.milestone) === "true"
  };
  console.log("Parsed settings:", settings);
  await prisma.settings.upsert({
    where: { shop: session.shop },
    update: settings,
    create: settings
  });
  return json({ status: "success" });
};
const SwitchOnIcon = () => /* @__PURE__ */ jsx("svg", { width: "32", height: "16", viewBox: "0 0 32 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsxs("g", { id: "Switch", children: [
  /* @__PURE__ */ jsx("path", { d: "M0 8C0 3.58172 3.58172 0 8 0H24C28.4183 0 32 3.58172 32 8V8C32 12.4183 28.4183 16 24 16H8C3.58172 16 0 12.4183 0 8V8Z", fill: "#303030" }),
  /* @__PURE__ */ jsx("circle", { id: "Switch_2", cx: "24", cy: "8", r: "4", fill: "white" })
] }) });
const SwitchOffIcon = () => /* @__PURE__ */ jsx("svg", { width: "32", height: "16", viewBox: "0 0 32 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsxs("g", { id: "Switch", children: [
  /* @__PURE__ */ jsx("mask", { id: "path-1-inside-1_381_1860", fill: "white", children: /* @__PURE__ */ jsx("path", { d: "M0 8C0 3.58172 3.58172 0 8 0H24C28.4183 0 32 3.58172 32 8V8C32 12.4183 28.4183 16 24 16H8C3.58172 16 0 12.4183 0 8V8Z" }) }),
  /* @__PURE__ */ jsx("path", { d: "M0 8C0 3.58172 3.58172 0 8 0H24C28.4183 0 32 3.58172 32 8V8C32 12.4183 28.4183 16 24 16H8C3.58172 16 0 12.4183 0 8V8Z", fill: "white" }),
  /* @__PURE__ */ jsx("path", { d: "M0 8M32 8M32 8M0 8M8 0V0.66H24V0V-0.66H8V0ZM32 8M24 16V15.34H8V16V16.66H24V16ZM0 8M8 16V15.34C3.94623 15.34 0.66 12.0538 0.66 8H0H-0.66C-0.66 12.7828 3.21721 16.66 8 16.66V16ZM32 8H31.34C31.34 12.0538 28.0538 15.34 24 15.34V16V16.66C28.7828 16.66 32.66 12.7828 32.66 8H32ZM24 0V0.66C28.0538 0.66 31.34 3.94623 31.34 8H32H32.66C32.66 3.21721 28.7828 -0.66 24 -0.66V0ZM8 0V-0.66C3.21721 -0.66 -0.66 3.21721 -0.66 8H0H0.66C0.66 3.94623 3.94623 0.66 8 0.66V0Z", fill: "#8A8A8A", mask: "url(#path-1-inside-1_381_1860)" }),
  /* @__PURE__ */ jsx("circle", { id: "Switch_2", cx: "8", cy: "8", r: "4", fill: "#8A8A8A" })
] }) });
const ArrowRightIcon = () => /* @__PURE__ */ jsx("svg", { width: "20", height: "20", viewBox: "0 0 13 10", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M0 4.74953C0 4.55062 0.0790177 4.35986 0.21967 4.2192C0.360322 4.07855 0.551088 3.99953 0.75 3.99953H10.44L7.72 1.27953C7.6504 1.20993 7.59519 1.1273 7.55752 1.03637C7.51985 0.945429 7.50047 0.847963 7.50047 0.749533C7.50047 0.651103 7.51985 0.553637 7.55752 0.462699C7.59519 0.371762 7.6504 0.289134 7.72 0.219533C7.7896 0.149933 7.87223 0.0947223 7.96317 0.0570548C8.0541 0.0193872 8.15157 -7.33362e-10 8.25 0C8.34843 7.33361e-10 8.4459 0.0193872 8.53683 0.0570548C8.62777 0.0947223 8.7104 0.149933 8.78 0.219533L12.78 4.21953C12.9205 4.36016 12.9993 4.55078 12.9993 4.74953C12.9993 4.94828 12.9205 5.13891 12.78 5.27953L8.78 9.27953C8.7104 9.34913 8.62777 9.40434 8.53683 9.44201C8.4459 9.47968 8.34843 9.49907 8.25 9.49907C8.15157 9.49907 8.0541 9.47968 7.96317 9.44201C7.87223 9.40434 7.7896 9.34913 7.72 9.27953C7.6504 9.20993 7.59519 9.1273 7.55752 9.03637C7.51985 8.94543 7.50047 8.84796 7.50047 8.74953C7.50047 8.6511 7.51985 8.55364 7.55752 8.4627C7.59519 8.37176 7.6504 8.28913 7.72 8.21953L10.44 5.49953H0.75C0.551088 5.49953 0.360322 5.42052 0.21967 5.27986C0.0790177 5.13921 0 4.94845 0 4.74953Z", fill: "white" }) });
const styles$2 = {
  page: {
    background: "#f3f3f3",
    minHeight: "100vh",
    padding: "80px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "40px",
    fontFamily: "'Inter', sans-serif"
  },
  header: {
    width: "100%",
    maxWidth: "1200px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start"
  },
  titleWrapper: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    height: "32px"
  },
  title: {
    fontSize: "24px",
    fontWeight: 600,
    lineHeight: "32px",
    color: "#303030",
    margin: 0,
    letterSpacing: "-0.2px"
  },
  nextButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    // increased gap slightly
    padding: "6px 12px",
    borderRadius: "8px",
    background: "linear-gradient(90deg, #303030 0%, #303030 100%)",
    backgroundImage: "linear-gradient(rgba(48, 48, 48, 0) 63.532%, rgba(255, 255, 255, 0.15) 100%), linear-gradient(90deg, #303030 0%, #303030 100%)",
    boxShadow: "inset 0px -1px 0px 1px rgba(0,0,0,0.8), inset 0px 0px 0px 1px #303030, inset 0px 0.5px 0px 1.5px rgba(255,255,255,0.25)",
    border: "none",
    cursor: "pointer",
    color: "white",
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "16px",
    minWidth: "60px"
  },
  // nextButtonIcon style removed as we'll inline or simplify
  card: {
    width: "100%",
    maxWidth: "1200px",
    background: "#ffffff",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0px 5px 5px 0px rgba(0,0,0,0.03), 0px 3px 3px 0px rgba(0,0,0,0.02), 0px 2px 2px 0px rgba(0,0,0,0.02), 0px 1px 1px 0px rgba(0,0,0,0.03), 0px 0.5px 0.5px 0px rgba(0,0,0,0.04), 0px 0px 0px 0px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "32px"
  },
  fieldContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    width: "100%"
  },
  fieldLabel: {
    fontSize: "13px",
    fontWeight: 400,
    lineHeight: "20px",
    color: "#303030"
    // s-text-base
  },
  inputWrapper: {
    background: "#ffffff",
    border: "0.66px solid #8a8a8a",
    // s-forms-border
    borderRadius: "8px",
    padding: "6px 12px",
    display: "flex",
    alignItems: "flex-start",
    overflow: "hidden"
  },
  input: {
    width: "100%",
    border: "none",
    outline: "none",
    fontSize: "13px",
    lineHeight: "20px",
    color: "#616161",
    // s-text-subdued
    padding: 0,
    background: "transparent"
  },
  fieldHelper: {
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "16px",
    color: "#616161",
    // s-text-subdued
    margin: 0
  },
  gridContainer: {
    display: "flex",
    gap: "12px",
    width: "100%",
    alignItems: "flex-start"
  },
  column: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  switchContainer: {
    display: "flex",
    gap: "8px",
    alignItems: "flex-start",
    cursor: "pointer",
    userSelect: "none"
    // Prevent text selection on click
  },
  switchIcon: {
    width: "32px",
    height: "16px",
    flexShrink: 0,
    marginTop: "2px"
  },
  switchLabelContainer: {
    display: "flex",
    flexDirection: "column",
    paddingTop: "0px"
  },
  switchLabel: {
    fontSize: "13px",
    fontWeight: 400,
    lineHeight: "20px",
    color: "#303030",
    margin: 0
  },
  switchDescription: {
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "16px",
    color: "#616161",
    whiteSpace: "pre-line"
  }
};
function Switch({ label, description, checked, onChange }) {
  return /* @__PURE__ */ jsxs("div", { style: styles$2.switchContainer, onClick: () => onChange(!checked), children: [
    /* @__PURE__ */ jsx("div", { style: styles$2.switchIcon, children: checked ? /* @__PURE__ */ jsx(SwitchOnIcon, {}) : /* @__PURE__ */ jsx(SwitchOffIcon, {}) }),
    /* @__PURE__ */ jsxs("div", { style: styles$2.switchLabelContainer, children: [
      /* @__PURE__ */ jsx("p", { style: styles$2.switchLabel, children: label }),
      description && /* @__PURE__ */ jsx("p", { style: styles$2.switchDescription, children: description })
    ] })
  ] });
}
function Notifications() {
  const { settings: initialSettings } = useLoaderData();
  const [settings, setSettings] = useState(initialSettings);
  const [isDirty, setIsDirty] = useState(false);
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSaving = navigation.state === "submitting";
  useEffect(() => {
    setSettings(initialSettings);
  }, [initialSettings]);
  const handleChange = useCallback((key, value) => {
    setSettings((prev) => {
      const newSettings = { ...prev, [key]: value };
      return newSettings;
    });
    setIsDirty(true);
  }, []);
  const handleSave = () => {
    submit(settings, {
      method: "post"
    });
    setIsDirty(false);
  };
  const handleDiscard = () => {
    setSettings(initialSettings);
    setIsDirty(false);
  };
  return /* @__PURE__ */ jsxs("div", { style: styles$2.page, children: [
    isDirty && /* @__PURE__ */ jsxs(SaveBar, { id: "my-save-bar", children: [
      /* @__PURE__ */ jsx("button", { variant: "primary", onClick: handleSave, disabled: isSaving, children: "Save" }),
      /* @__PURE__ */ jsx("button", { onClick: handleDiscard, children: "Discard" })
    ] }),
    /* @__PURE__ */ jsxs("div", { style: styles$2.header, children: [
      /* @__PURE__ */ jsx("div", { style: styles$2.titleWrapper, children: /* @__PURE__ */ jsx("h1", { style: styles$2.title, children: "Notification" }) }),
      /* @__PURE__ */ jsxs("button", { style: styles$2.nextButton, children: [
        "Next",
        /* @__PURE__ */ jsx(ArrowRightIcon, {})
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { style: styles$2.card, children: [
      /* @__PURE__ */ jsxs("div", { style: styles$2.fieldContainer, children: [
        /* @__PURE__ */ jsx("label", { style: styles$2.fieldLabel, children: "Notification" }),
        /* @__PURE__ */ jsx("div", { style: styles$2.inputWrapper, children: /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            value: settings.email || "",
            onChange: (e) => handleChange("email", e.target.value),
            placeholder: "Notification",
            style: styles$2.input
          }
        ) }),
        /* @__PURE__ */ jsx("p", { style: styles$2.fieldHelper, children: "Support multiple emails, separated by comma. eg a@a.com, b@b.com" })
      ] }),
      /* @__PURE__ */ jsxs("div", { style: styles$2.fieldContainer, children: [
        /* @__PURE__ */ jsx("label", { style: styles$2.fieldLabel, children: "Notification email language" }),
        /* @__PURE__ */ jsx("div", { style: styles$2.inputWrapper, children: /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            value: settings.language || "",
            onChange: (e) => handleChange("language", e.target.value),
            placeholder: "English",
            style: styles$2.input
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxs("div", { style: styles$2.gridContainer, children: [
        /* @__PURE__ */ jsxs("div", { style: styles$2.column, children: [
          /* @__PURE__ */ jsx(Switch, { label: "Daily summary email", checked: settings.dailySummary, onChange: (val) => handleChange("dailySummary", val) }),
          /* @__PURE__ */ jsx(Switch, { label: "Sync success", checked: settings.syncSuccess, onChange: (val) => handleChange("syncSuccess", val) }),
          /* @__PURE__ */ jsx(Switch, { label: "Sync failure", checked: settings.syncFailure, onChange: (val) => handleChange("syncFailure", val) }),
          /* @__PURE__ */ jsx(Switch, { label: "Low credit alert (less than 10)", checked: settings.lowCredit, onChange: (val) => handleChange("lowCredit", val) }),
          /* @__PURE__ */ jsx(Switch, { label: "New features and special offers", checked: settings.newFeatures, onChange: (val) => handleChange("newFeatures", val) })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: styles$2.column, children: [
          /* @__PURE__ */ jsx(
            Switch,
            {
              label: "Low stock alert.",
              description: "Low stock level that has been set to each update product feed",
              checked: settings.lowStock,
              onChange: (val) => handleChange("lowStock", val)
            }
          ),
          /* @__PURE__ */ jsx(
            Switch,
            {
              label: "Back in stock alert.",
              description: "Products that are back in stock from each update feed",
              checked: settings.backInStock,
              onChange: (val) => handleChange("backInStock", val)
            }
          ),
          /* @__PURE__ */ jsx(
            Switch,
            {
              label: "Quantity zero alert",
              description: "When update stops reaching the threshold selected in Advanced",
              checked: settings.quantityZero,
              onChange: (val) => handleChange("quantityZero", val)
            }
          ),
          /* @__PURE__ */ jsx(
            Switch,
            {
              label: "Transactions",
              description: "Events such as subscriptions, uninstalls, important updates etc",
              checked: settings.transactions,
              onChange: (val) => handleChange("transactions", val)
            }
          ),
          /* @__PURE__ */ jsx(
            Switch,
            {
              label: "Milestone",
              description: "Special reminders such as first time usage and account inactivity",
              checked: settings.milestone,
              onChange: (val) => handleChange("milestone", val)
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const route8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action,
  default: Notifications,
  links: links$4,
  loader: loader$5
}, Symbol.toStringTag, { value: "Module" }));
const links$3 = () => [{ rel: "stylesheet", href: dashboardStyles }];
const loader$4 = async ({ request }) => {
  return new Response(JSON.stringify({
    feedLimit: { used: 1, max: 3 },
    totalProducts: { used: 9, max: 1e4 },
    noChargeFeedLimit: { used: 1, max: 10 },
    creditsFeedLimit: { used: 1, max: 10 },
    credits: 0
  }), { headers: { "Content-Type": "application/json" } });
};
const UpdateIcon = ({ color = "#5C0C81" }) => /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("g", { transform: "translate(3.5, 3.5)", children: /* @__PURE__ */ jsx("path", { d: "M13 2.76C13 2.95891 12.921 3.14968 12.7803 3.29033C12.6397 3.43098 12.4489 3.51 12.25 3.51C12.0511 3.51 11.8603 3.43098 11.7197 3.29033C11.579 3.14968 11.5 2.95891 11.5 2.76V2.25C11.5 2.05109 11.421 1.86032 11.2803 1.71967C11.1397 1.57902 10.9489 1.5 10.75 1.5H2.25C2.05109 1.5 1.86032 1.57902 1.71967 1.71967C1.57902 1.86032 1.5 2.05109 1.5 2.25V2.76C1.5 2.95891 1.42098 3.14968 1.28033 3.29033C1.13968 3.43098 0.948912 3.51 0.75 3.51C0.551088 3.51 0.360322 3.43098 0.21967 3.29033C0.0790177 3.14968 0 2.95891 0 2.76V2.25C0 1.65326 0.237053 1.08097 0.65901 0.65901C1.08097 0.237053 1.65326 0 2.25 0H10.75C11.3467 0 11.919 0.237053 12.341 0.65901C12.7629 1.08097 13 1.65326 13 2.25V2.76Z", fill: color }) }),
  /* @__PURE__ */ jsx("g", { transform: "translate(6.25, 6.76)", children: /* @__PURE__ */ jsx("path", { d: "M4.49953 9.24934C4.49953 9.44825 4.42052 9.63902 4.27986 9.77967C4.13921 9.92032 3.94845 9.99934 3.74953 9.99934C3.55062 9.99934 3.35986 9.92032 3.2192 9.77967C3.07855 9.63902 2.99953 9.44825 2.99953 9.24934V2.55934L1.27953 4.27934C1.20993 4.34894 1.1273 4.40415 1.03637 4.44182C0.945429 4.47949 0.847963 4.49887 0.749533 4.49887C0.651103 4.49887 0.553637 4.47949 0.462699 4.44182C0.371762 4.40415 0.289134 4.34894 0.219533 4.27934C0.149932 4.20974 0.0947226 4.12711 0.057055 4.03617C0.0193874 3.94524 -7.33362e-10 3.84777 0 3.74934C7.33362e-10 3.65091 0.0193874 3.55344 0.057055 3.46251C0.0947226 3.37157 0.149932 3.28894 0.219533 3.21934L3.21953 0.21934C3.36016 0.0788894 3.55078 0 3.74953 0C3.94828 0 4.13891 0.0788894 4.27953 0.21934L7.27953 3.21934C7.34913 3.28894 7.40434 3.37157 7.44201 3.46251C7.47968 3.55344 7.49907 3.65091 7.49907 3.74934C7.49907 3.84777 7.47968 3.94524 7.44201 4.03617C7.40434 4.12711 7.34913 4.20974 7.27953 4.27934C7.20993 4.34894 7.1273 4.40415 7.03637 4.44182C6.94543 4.47949 6.84796 4.49887 6.74953 4.49887C6.6511 4.49887 6.55364 4.47949 6.4627 4.44182C6.37176 4.40415 6.28913 4.34894 6.21953 4.27934L4.49953 2.55934V9.24934Z", fill: color }) })
] });
const ExportIcon$1 = ({ color = "#0A6177" }) => /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("g", { transform: "translate(6.25, 3.5)", children: /* @__PURE__ */ jsx("path", { d: "M4.49953 9.24934C4.49953 9.44825 4.42052 9.63902 4.27986 9.77967C4.13921 9.92032 3.94845 9.99934 3.74953 9.99934C3.55062 9.99934 3.35986 9.92032 3.2192 9.77967C3.07855 9.63902 2.99953 9.44825 2.99953 9.24934V2.55934L1.27953 4.27934C1.20993 4.34894 1.1273 4.40415 1.03637 4.44182C0.945429 4.47949 0.847963 4.49887 0.749533 4.49887C0.651103 4.49887 0.553637 4.47949 0.462699 4.44182C0.371762 4.40415 0.289134 4.34894 0.219533 4.27934C0.149932 4.20974 0.0947226 4.12711 0.057055 4.03617C0.0193874 3.94524 -1.46672e-09 3.84777 0 3.74934C1.46672e-09 3.65091 0.0193874 3.55344 0.057055 3.46251C0.0947226 3.37157 0.149932 3.28894 0.219533 3.21934L3.21953 0.21934C3.36016 0.0788896 3.55078 0 3.74953 0C3.94828 0 4.13891 0.0788896 4.27953 0.21934L7.27953 3.21934C7.34913 3.28894 7.40434 3.37157 7.44201 3.46251C7.47968 3.55344 7.49907 3.65091 7.49907 3.74934C7.49907 3.84777 7.47968 3.94524 7.44201 4.03617C7.40434 4.12711 7.34913 4.20974 7.27953 4.27934C7.20993 4.34894 7.1273 4.40415 7.03637 4.44182C6.94543 4.47949 6.84796 4.49887 6.74953 4.49887C6.6511 4.49887 6.55364 4.47949 6.4627 4.44182C6.37176 4.40415 6.28913 4.34894 6.21953 4.27934L4.49953 2.55934V9.24934Z", fill: color }) }),
  /* @__PURE__ */ jsx("g", { transform: "translate(3.5, 13)", children: /* @__PURE__ */ jsx("path", { d: "M13 0.75C13 0.551088 12.921 0.360323 12.7803 0.21967C12.6397 0.079018 12.4489 0 12.25 0C12.0511 0 11.8603 0.079018 11.7197 0.21967C11.579 0.360323 11.5 0.551088 11.5 0.75V1.51C11.5 1.70891 11.421 1.89968 11.2803 2.04033C11.1397 2.18098 10.9489 2.26 10.75 2.26H2.25C2.05109 2.26 1.86032 2.18098 1.71967 2.04033C1.57902 1.89968 1.5 1.70891 1.5 1.51V0.75C1.5 0.551088 1.42098 0.360323 1.28033 0.21967C1.13968 0.079018 0.948912 0 0.75 0C0.551088 0 0.360322 0.079018 0.21967 0.21967C0.0790177 0.360323 0 0.551088 0 0.75V1.51C0 2.10674 0.237053 2.67903 0.65901 3.10099C1.08097 3.52295 1.65326 3.76 2.25 3.76H10.75C11.3467 3.76 11.919 3.52295 12.341 3.10099C12.7629 2.67903 13 2.10674 13 1.51V0.75Z", fill: color }) })
] });
const PencilIcon = ({ color = "#706910" }) => /* @__PURE__ */ jsx("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("g", { transform: "translate(3.5, 3.55)", children: /* @__PURE__ */ jsx("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12.155 0.789109C11.9048 0.538931 11.6078 0.340479 11.281 0.205083C10.9541 0.0696875 10.6038 0 10.25 0C9.89621 0 9.54588 0.0696875 9.21902 0.205083C8.89215 0.340479 8.59516 0.538931 8.345 0.789109L7.746 1.38811L7.737 1.37911L6.677 2.43911L6.686 2.44911L0.806 8.32911C0.290209 8.84461 0.000288342 9.54387 0 10.2731V12.1951C0 12.394 0.0790177 12.5848 0.21967 12.7254C0.360322 12.8661 0.551088 12.9451 0.75 12.9451H2.672C3.40123 12.9448 4.1005 12.6549 4.616 12.1391L12.156 4.59911C12.4062 4.34895 12.6046 4.05195 12.74 3.72509C12.8754 3.39823 12.9451 3.0479 12.9451 2.69411C12.9451 2.34031 12.8754 1.98999 12.74 1.66312C12.6046 1.33626 12.4062 1.03927 12.156 0.789109H12.155ZM7.746 3.50911L1.866 9.38911C1.74993 9.50521 1.65787 9.64303 1.59507 9.7947C1.53228 9.94638 1.49997 10.1089 1.5 10.2731V11.4451H2.672C3.003 11.4451 3.322 11.3131 3.555 11.0791L9.435 5.19911L7.746 3.50911ZM10.496 4.13811L11.095 3.53911C11.3043 3.31207 11.4176 3.01289 11.4114 2.70418C11.4051 2.39546 11.2796 2.10114 11.0613 1.8828C10.843 1.66447 10.5486 1.53903 10.2399 1.53275C9.93122 1.52647 9.63204 1.63983 9.405 1.84911L8.807 2.44911L10.496 4.13811Z", fill: color }) }) });
const TrashIcon = ({ color = "#4A4A4A" }) => /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("g", { transform: "translate(10.75, 8.25)", children: /* @__PURE__ */ jsx("path", { d: "M0.75 0C0.948912 0 1.13968 0.0790175 1.28033 0.21967C1.42098 0.360322 1.5 0.551088 1.5 0.75V5C1.5 5.19891 1.42098 5.38968 1.28033 5.53033C1.13968 5.67098 0.948912 5.75 0.75 5.75C0.551088 5.75 0.360323 5.67098 0.21967 5.53033C0.079018 5.38968 0 5.19891 0 5V0.75C0 0.551088 0.079018 0.360322 0.21967 0.21967C0.360323 0.0790175 0.551088 0 0.75 0Z", fill: color }) }),
  /* @__PURE__ */ jsx("g", { transform: "translate(7.75, 8.25)", children: /* @__PURE__ */ jsx("path", { d: "M1.5 0.75C1.5 0.551088 1.42098 0.360322 1.28033 0.21967C1.13968 0.0790175 0.948912 0 0.75 0C0.551088 0 0.360322 0.0790175 0.21967 0.21967C0.0790175 0.360322 0 0.551088 0 0.75V5C0 5.19891 0.0790175 5.38968 0.21967 5.53033C0.360322 5.67098 0.551088 5.75 0.75 5.75C0.948912 5.75 1.13968 5.67098 1.28033 5.53033C1.42098 5.38968 1.5 5.19891 1.5 5V0.75Z", fill: color }) }),
  /* @__PURE__ */ jsx("g", { transform: "translate(3.5, 2.5)", children: /* @__PURE__ */ jsx("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M3.75 2.75C3.75 2.02065 4.03973 1.32118 4.55546 0.805456C5.07118 0.289731 5.77065 0 6.5 0C7.22935 0 7.92882 0.289731 8.44454 0.805456C8.96027 1.32118 9.25 2.02065 9.25 2.75H12.25C12.4489 2.75 12.6397 2.82902 12.7803 2.96967C12.921 3.11032 13 3.30109 13 3.5C13 3.69891 12.921 3.88968 12.7803 4.03033C12.6397 4.17098 12.4489 4.25 12.25 4.25H11.5V9.7C11.5 11.38 11.5 12.22 11.173 12.862C10.8854 13.4265 10.4265 13.8854 9.862 14.173C9.22 14.5 8.38 14.5 6.7 14.5H6.3C4.62 14.5 3.78 14.5 3.138 14.173C2.57354 13.8854 2.11462 13.4265 1.827 12.862C1.5 12.22 1.5 11.38 1.5 9.7V4.25H0.75C0.551088 4.25 0.360322 4.17098 0.21967 4.03033C0.0790177 3.88968 0 3.69891 0 3.5C0 3.30109 0.0790177 3.11032 0.21967 2.96967C0.360322 2.82902 0.551088 2.75 0.75 2.75H3.75ZM5.25 2.75C5.25 2.41848 5.3817 2.10054 5.61612 1.86612C5.85054 1.6317 6.16848 1.5 6.5 1.5C6.83152 1.5 7.14946 1.6317 7.38388 1.86612C7.6183 2.10054 7.75 2.41848 7.75 2.75H5.25ZM3 4.25H10V9.7C10 10.565 9.999 11.123 9.964 11.548C9.931 11.956 9.874 12.107 9.836 12.181C9.69224 12.463 9.46297 12.6922 9.181 12.836C9.107 12.874 8.956 12.931 8.548 12.964C8.123 12.999 7.565 13 6.7 13H6.3C5.435 13 4.877 12.999 4.452 12.964C4.044 12.931 3.893 12.874 3.819 12.836C3.53666 12.6924 3.30702 12.4631 3.163 12.181C3.126 12.107 3.069 11.956 3.036 11.548C3.001 11.123 3 10.565 3 9.7V4.25Z", fill: color }) })
] });
function BackArrowIcon$1() {
  return /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
    /* @__PURE__ */ jsx("path", { d: "M15.833 10H4.167", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M10 15.833L4.167 10L10 4.167", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function ChevronDownIcon$2() {
  return /* @__PURE__ */ jsx("svg", { width: "16", height: "16", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { d: "M5 7.5L10 12.5L15 7.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
const styles$1 = {
  page: {
    maxWidth: 1040,
    margin: "0 auto",
    padding: "32px 20px 48px",
    fontFamily: "'Inter', sans-serif",
    color: "#303030"
  },
  backLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontSize: 16,
    fontWeight: 600,
    color: "#303030",
    textDecoration: "none",
    marginBottom: 32,
    cursor: "pointer"
  },
  hero: {
    marginBottom: 32
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 700,
    color: "#303030",
    margin: "0 0 8px",
    lineHeight: "32px"
  },
  heroSub: {
    fontSize: 14,
    color: "#5e5e5e",
    margin: 0,
    lineHeight: "20px"
  },
  section: {
    background: "#f3f3f3",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: "#303030",
    margin: 0
  },
  sectionMeta: {
    display: "flex",
    gap: 20,
    fontSize: 12,
    color: "#5e5e5e"
  },
  cardsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 12
  },
  card: {
    background: "#ffffff",
    borderRadius: 12,
    padding: "24px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    cursor: "pointer",
    border: "2px solid transparent",
    transition: "border-color 0.15s, box-shadow 0.15s",
    position: "relative"
  },
  cardHover: {
    borderColor: "#005bd3",
    boxShadow: "0 0 0 1px #005bd3"
  },
  iconCircle: (bg) => ({
    width: 40,
    height: 40,
    borderRadius: "50%",
    background: bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#ffffff",
    marginBottom: 12
  }),
  cardTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: "#303030",
    marginBottom: 4
  },
  cardDesc: {
    fontSize: 13,
    color: "#5e5e5e",
    lineHeight: "18px"
  },
  badgeMostPopular: {
    position: "absolute",
    top: 12,
    right: 12,
    background: "#d5ebff",
    // Light Blue from Figma
    color: "#003a5a",
    // Dark Blue from Figma
    fontSize: 11,
    fontWeight: 600,
    padding: "2px 8px",
    borderRadius: 6
  },
  badgeNew: {
    position: "absolute",
    top: 12,
    right: 12,
    background: "#cdfed4",
    color: "#014b40",
    fontSize: 11,
    fontWeight: 600,
    padding: "2px 8px",
    borderRadius: 6
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    marginTop: 24,
    fontSize: 14,
    color: "#5e5e5e",
    cursor: "pointer"
  }
};
const MONTHLY_CARDS = [
  {
    key: "update",
    title: "Update",
    desc: "Existing products in store",
    iconBg: "#d188f3",
    // Purple
    iconColor: "#5C0C81",
    iconComponent: UpdateIcon,
    badge: "most-popular"
  },
  {
    key: "export",
    title: "Export",
    desc: "Products to external destination",
    iconBg: "#b7ecf9",
    // Light Blue
    iconColor: "#0A6177",
    iconComponent: ExportIcon$1
  }
];
const NO_CHARGE_CARDS = [
  {
    key: "bulk",
    title: "Bulk product edit",
    desc: "Bulk product edit in second",
    iconBg: "#88a8f3",
    // Blue
    iconColor: "#092972",
    iconComponent: PencilIcon,
    badge: "new"
  },
  {
    key: "remove",
    title: "Remove",
    desc: "Delete of archive unwanted products",
    iconBg: "#dfdede",
    // Grey
    iconColor: "#727171",
    iconComponent: TrashIcon
  }
];
const CREDITS_CARDS = [
  {
    key: "add",
    title: "Add",
    desc: "New products to store",
    iconBg: "#f4efa8",
    // Yellow
    iconColor: "#706910",
    iconComponent: PencilIcon
  }
];
function CreateFeed() {
  const { feedLimit, totalProducts, noChargeFeedLimit, creditsFeedLimit, credits } = useLoaderData();
  useNavigate();
  return /* @__PURE__ */ jsxs("div", { style: styles$1.page, children: [
    /* @__PURE__ */ jsxs(Link, { to: "/app", style: styles$1.backLink, children: [
      /* @__PURE__ */ jsx(BackArrowIcon$1, {}),
      " Create new feed"
    ] }),
    /* @__PURE__ */ jsxs("div", { style: styles$1.hero, children: [
      /* @__PURE__ */ jsx("h1", { style: styles$1.heroTitle, children: "Let's keep your inventory accurate & up to date!" }),
      /* @__PURE__ */ jsx("p", { style: styles$1.heroSub, children: "Choose which action you'd like to perform with your products" })
    ] }),
    /* @__PURE__ */ jsxs("div", { style: styles$1.section, children: [
      /* @__PURE__ */ jsxs("div", { style: styles$1.sectionHeader, children: [
        /* @__PURE__ */ jsx("p", { style: styles$1.sectionTitle, children: "Monthly" }),
        /* @__PURE__ */ jsxs("div", { style: styles$1.sectionMeta, children: [
          /* @__PURE__ */ jsxs("span", { children: [
            "Feed limit ",
            feedLimit.used,
            " / ",
            feedLimit.max,
            " (max)"
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            "Total products ",
            totalProducts.used,
            " / ",
            totalProducts.max.toLocaleString(),
            " (max)"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { style: styles$1.cardsRow, children: MONTHLY_CARDS.map((card) => /* @__PURE__ */ jsx(ActionCard, { card }, card.key)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { style: styles$1.section, children: [
      /* @__PURE__ */ jsxs("div", { style: styles$1.sectionHeader, children: [
        /* @__PURE__ */ jsx("p", { style: styles$1.sectionTitle, children: "No charged applied" }),
        /* @__PURE__ */ jsx("div", { style: styles$1.sectionMeta, children: /* @__PURE__ */ jsxs("span", { children: [
          "Feed limit ",
          noChargeFeedLimit.used,
          " / ",
          noChargeFeedLimit.max,
          " (max)"
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { style: styles$1.cardsRow, children: NO_CHARGE_CARDS.map((card) => /* @__PURE__ */ jsx(ActionCard, { card }, card.key)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { style: styles$1.section, children: [
      /* @__PURE__ */ jsxs("div", { style: styles$1.sectionHeader, children: [
        /* @__PURE__ */ jsx("p", { style: styles$1.sectionTitle, children: "Credits" }),
        /* @__PURE__ */ jsxs("div", { style: styles$1.sectionMeta, children: [
          /* @__PURE__ */ jsxs("span", { children: [
            "Feed limit ",
            creditsFeedLimit.used,
            " / ",
            creditsFeedLimit.max,
            " (max)"
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            "Credit(s) remaining: ",
            credits
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { style: styles$1.cardsRow, children: CREDITS_CARDS.map((card) => /* @__PURE__ */ jsx(ActionCard, { card }, card.key)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { style: styles$1.footer, children: [
      /* @__PURE__ */ jsx("span", { children: "Not sure what to choose?" }),
      /* @__PURE__ */ jsx(ChevronDownIcon$2, {})
    ] })
  ] });
}
function ActionCard({ card }) {
  const CardContent = /* @__PURE__ */ jsxs(
    "div",
    {
      style: styles$1.card,
      onMouseEnter: (e) => {
        e.currentTarget.style.borderColor = "#005bd3";
        e.currentTarget.style.boxShadow = "0 0 0 1px #005bd3";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.borderColor = "transparent";
        e.currentTarget.style.boxShadow = "none";
      },
      children: [
        card.badge === "most-popular" && /* @__PURE__ */ jsx("span", { style: styles$1.badgeMostPopular, children: "Most Popular" }),
        card.badge === "new" && /* @__PURE__ */ jsx("span", { style: styles$1.badgeNew, children: "New" }),
        /* @__PURE__ */ jsx("div", { style: styles$1.iconCircle(card.iconBg), children: /* @__PURE__ */ jsx(card.iconComponent, { color: card.iconColor }) }),
        /* @__PURE__ */ jsx("div", { style: styles$1.cardTitle, children: card.title }),
        /* @__PURE__ */ jsx("div", { style: styles$1.cardDesc, children: card.desc })
      ]
    }
  );
  return /* @__PURE__ */ jsx(Link, { to: "/app/connection", style: { textDecoration: "none", color: "inherit" }, children: CardContent });
}
const route9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: CreateFeed,
  links: links$3,
  loader: loader$4
}, Symbol.toStringTag, { value: "Module" }));
const IconPlaceholder = ({ color = "#616161", letter = "?" }) => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "20", r: "20", fill: "#f0f0f0" }),
  /* @__PURE__ */ jsx("text", { x: "20", y: "25", fontSize: "18", fontWeight: "bold", fill: color, textAnchor: "middle", children: letter })
] });
const GoogleSheetIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("rect", { x: "5", y: "5", width: "30", height: "30", rx: "4", fill: "#1ea366" }),
  /* @__PURE__ */ jsx("path", { d: "M12 20h16M12 14h16M12 26h10", stroke: "white", strokeWidth: "3", strokeLinecap: "round" })
] });
const FTPIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("rect", { x: "5", y: "8", width: "30", height: "24", rx: "2", fill: "#0077b5" }),
  /* @__PURE__ */ jsx("path", { d: "M12 20h16M20 12v16", stroke: "white", strokeWidth: "2", strokeLinecap: "round" }),
  /* @__PURE__ */ jsx("circle", { cx: "28", cy: "24", r: "2", fill: "white" })
] });
const GlobalCraftsIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "20", r: "15", fill: "#e34f26" }),
  /* @__PURE__ */ jsx("path", { d: "M10 20h20M20 10v20", stroke: "white", strokeWidth: "2" })
] });
const SharePointIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "12", r: "5", fill: "#0078d4" }),
  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "20", r: "5", fill: "#0078d4", opacity: "0.8" }),
  /* @__PURE__ */ jsx("circle", { cx: "28", cy: "20", r: "5", fill: "#0078d4", opacity: "0.8" }),
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "28", r: "5", fill: "#0078d4" })
] });
const ShopifyIcon = () => /* @__PURE__ */ jsx("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { d: "M30 10l-4 24-12 2-6-16 4-8 6 4 6-4 6 4z", fill: "#96bf48" }) });
const DropboxIcon = () => /* @__PURE__ */ jsx("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { d: "M10 12l5 4-5 4-5-4 5-4zm10 0l5 4-5 4-5-4 5-4zm10 0l5 4-5 4-5-4 5-4zM20 22l5 4-5 4-5-4 5-4z", fill: "#0061ff" }) });
const EmailIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("rect", { x: "4", y: "10", width: "32", height: "20", rx: "2", fill: "#dddddd" }),
  /* @__PURE__ */ jsx("path", { d: "M4 10l16 12 16-12", stroke: "#666", strokeWidth: "2" })
] });
const DownloadIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "20", r: "15", fill: "#444" }),
  /* @__PURE__ */ jsx("path", { d: "M20 10v12M14 16l6 6 6-6", stroke: "white", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })
] });
const WooCommerceIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "20", r: "15", fill: "#96588a" }),
  /* @__PURE__ */ jsx("path", { d: "M14 18l4 6 8-10", stroke: "white", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })
] });
const DigitalOceanIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("rect", { x: "8", y: "8", width: "24", height: "24", rx: "4", fill: "#0080ff" }),
  /* @__PURE__ */ jsx("path", { d: "M12 28h8v-8h8", stroke: "white", strokeWidth: "2", fill: "none" })
] });
const BigCommerceIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "20", r: "15", fill: "#121118" }),
  /* @__PURE__ */ jsx("text", { x: "20", y: "26", fontSize: "16", fontWeight: "bold", fill: "white", textAnchor: "middle", children: "B" })
] });
const AirtableIcon = () => /* @__PURE__ */ jsx("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { d: "M20 4l-8 10h16l-8-10zM8 18l-8 10h16l-8-10zM32 18l-8 10h16l-8-10z", fill: "#fcb400" }) });
const OdooIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "20", r: "15", fill: "#714b67" }),
  /* @__PURE__ */ jsx("text", { x: "20", y: "25", fontSize: "12", fontWeight: "bold", fill: "white", textAnchor: "middle", children: "ODOO" })
] });
const PrintifyIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("rect", { x: "5", y: "10", width: "30", height: "20", fill: "#77b900" }),
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "20", r: "6", fill: "white" })
] });
const WixIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("circle", { cx: "20", cy: "20", r: "15", fill: "#000" }),
  /* @__PURE__ */ jsx("text", { x: "20", y: "25", fontSize: "10", fontWeight: "bold", fill: "white", textAnchor: "middle", children: "WiX" })
] });
const VendIcon = () => /* @__PURE__ */ jsxs("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("rect", { x: "5", y: "5", width: "30", height: "30", fill: "#41b883" }),
  /* @__PURE__ */ jsx("path", { d: "M20 5v30M5 20h30", stroke: "white", strokeWidth: "4" })
] });
const BackArrowIcon = () => /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("path", { d: "M15.833 10H4.167", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
  /* @__PURE__ */ jsx("path", { d: "M10 15.833L4.167 10L10 4.167", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
] });
const FilterIcon$1 = () => /* @__PURE__ */ jsx("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { d: "M5 10H15M2.5 5H17.5M7.5 15H12.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) });
const SearchIcon$1 = () => /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("circle", { cx: "9", cy: "9", r: "6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
  /* @__PURE__ */ jsx("path", { d: "M14 14L18 18", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
] });
const ChevronDownIcon$1 = () => /* @__PURE__ */ jsx("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { d: "M5 7.5L10 12.5L15 7.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) });
const SECTIONS = [
  {
    title: "Connections",
    // Note: Figma shows 'Connections ' (with trailing space) in logic, 'Connections' in chip
    items: [
      { id: 1, name: "Google Sheet", sub: "Retrieve from FTP server", icon: GoogleSheetIcon },
      { id: 2, name: "Global Crafts", sub: "Retrieve from FTP server", icon: GlobalCraftsIcon },
      { id: 3, name: "FTP", sub: "Retrieve from FTP server", icon: FTPIcon },
      { id: 4, name: "Microsoft Sharepoint", sub: "Retrieve from FTP server", icon: SharePointIcon },
      { id: 5, name: "Shopify Product", sub: "Retrieve from FTP server", icon: ShopifyIcon },
      { id: 6, name: "FTP (TLS enabled)", sub: "Retrieve from FTP server", icon: FTPIcon },
      { id: 7, name: "Dropbox", sub: "Retrieve from FTP server", icon: DropboxIcon }
    ]
  },
  {
    title: "Platform",
    items: [
      { id: 8, name: "Shopify store", sub: "Retrieve from FTP server", icon: ShopifyIcon },
      { id: 9, name: "Email with Attachment", sub: "Retrieve from FTP server", icon: EmailIcon },
      { id: 10, name: "Download URL", sub: "Retrieve from FTP server", icon: DownloadIcon },
      { id: 11, name: "Shopify Public Store", sub: "Retrieve from FTP server", icon: ShopifyIcon },
      { id: 12, name: "Roma Costume", sub: "Retrieve from FTP server", icon: () => /* @__PURE__ */ jsx(IconPlaceholder, { letter: "R", color: "#A33" }) },
      { id: 13, name: "WooCommerce", sub: "Retrieve from FTP server", icon: WooCommerceIcon },
      { id: 14, name: "DigitalOcean", sub: "Retrieve from FTP server", icon: DigitalOceanIcon }
    ]
  },
  {
    title: "Suppliers",
    items: [
      { id: 15, name: "Bigcommerce Store", sub: "Retrieve from FTP server", icon: BigCommerceIcon },
      { id: 16, name: "Email with URL", sub: "Retrieve from FTP server", icon: EmailIcon },
      { id: 17, name: "Airtable API", sub: "Retrieve from FTP server", icon: AirtableIcon },
      { id: 18, name: "Odoo", sub: "Retrieve from FTP server", icon: OdooIcon },
      { id: 19, name: "Shopify Custom App", sub: "Retrieve from FTP server", icon: ShopifyIcon },
      { id: 20, name: "Bigcommerce", sub: "Retrieve from FTP server", icon: BigCommerceIcon },
      { id: 21, name: "Hill Interiors", sub: "Retrieve from FTP server", icon: () => /* @__PURE__ */ jsx(IconPlaceholder, { letter: "H", color: "#558" }) }
    ]
  },
  {
    title: "Marketplace",
    items: [
      { id: 22, name: "Printify", sub: "Retrieve from FTP server", icon: PrintifyIcon },
      { id: 23, name: "3rd Party Download", sub: "Retrieve from FTP server", icon: DownloadIcon },
      { id: 24, name: "FTP with TLS", sub: "Retrieve from FTP server", icon: FTPIcon },
      { id: 25, name: "VidaXL (DropXL)", sub: "Retrieve from FTP server", icon: () => /* @__PURE__ */ jsx(IconPlaceholder, { letter: "V", color: "#711" }) },
      { id: 26, name: "Wix Store", sub: "Retrieve from FTP server", icon: WixIcon },
      { id: 27, name: "Shopify store", sub: "Retrieve from FTP server", icon: ShopifyIcon },
      { id: 28, name: "Vend", sub: "Retrieve from FTP server", icon: VendIcon }
    ]
  }
];
const CHIPS = [
  { label: "Connections (27)" },
  { label: "Platform (17)" },
  { label: "Suppliers (248)" },
  { label: "Marketplace (7)" }
];
const styles = {
  pageContainer: {
    background: "#f3f3f3",
    minHeight: "100vh",
    padding: "80px 80px",
    fontFamily: "'Inter', sans-serif",
    display: "flex",
    flexDirection: "column",
    gap: 40,
    boxSizing: "border-box"
  },
  headerWrapper: {
    width: "100%",
    maxWidth: 1040,
    margin: "0 auto"
  },
  backLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontSize: 24,
    fontWeight: 600,
    color: "#303030",
    textDecoration: "none",
    letterSpacing: "-0.2px",
    lineHeight: "32px"
  },
  contentCard: {
    background: "#ffffff",
    borderRadius: 12,
    padding: "32px",
    boxShadow: "0px 5px 5px 0px rgba(0,0,0,0.03), 0px 3px 3px 0px rgba(0,0,0,0.02), 0px 2px 2px 0px rgba(0,0,0,0.02)",
    maxWidth: 1040,
    width: "100%",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: 40,
    boxSizing: "border-box"
  },
  intro: {
    display: "flex",
    flexDirection: "column",
    gap: 8
  },
  title: {
    fontSize: 18,
    fontWeight: 700,
    color: "#303030",
    margin: 0,
    letterSpacing: "-0.2px"
  },
  subtitle: {
    fontSize: 13,
    fontWeight: 400,
    color: "#616161",
    margin: 0
  },
  controlsWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: 16
  },
  toolbar: {
    display: "flex",
    gap: 12,
    width: "100%"
  },
  searchContainer: {
    flex: 1,
    position: "relative"
  },
  searchInput: {
    width: "100%",
    padding: "6px 12px 6px 32px",
    borderRadius: 8,
    border: "0.66px solid rgba(138,138,138,0.4)",
    fontSize: 14,
    outline: "none",
    height: 32,
    boxSizing: "border-box"
  },
  searchIcon: {
    position: "absolute",
    left: 8,
    top: "50%",
    transform: "translateY(-50%)",
    color: "#8a8a8a",
    width: 16,
    height: 16
  },
  filterBtn: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    padding: "6px 20px",
    background: "#f3f3f3",
    border: "0.66px solid rgba(138,138,138,0.4)",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 700,
    color: "#303030",
    cursor: "pointer",
    height: 32,
    boxSizing: "border-box"
  },
  chipsRow: {
    display: "flex",
    gap: 12
  },
  chip: {
    background: "rgba(0,0,0,0.06)",
    borderRadius: 8,
    padding: "2px 8px",
    fontSize: 12,
    color: "#616161",
    cursor: "pointer",
    display: "flex",
    alignItems: "center"
  },
  sectionsWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: 32
  },
  sectionGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 16
  },
  sectionGroupTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: "#616161",
    margin: 0
  },
  connectionCard: {
    border: "1px solid rgba(138,138,138,0.4)",
    borderRadius: 8,
    padding: "12px 16px",
    height: 126,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    cursor: "pointer",
    boxSizing: "border-box"
  },
  cardIcon: {
    width: 60,
    height: 60,
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  cardMeta: {
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    width: "100%"
  },
  cardName: {
    fontSize: 14,
    fontWeight: 500,
    color: "#303030",
    margin: 0,
    lineHeight: "20px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  cardSub: {
    fontSize: 11,
    color: "#b5b5b5",
    margin: 0,
    lineHeight: "12px"
  },
  // Flex adjustments for grid
  gridRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 28,
    alignItems: "flex-start"
  },
  cardWrapper: {
    width: 173,
    // Fixed width from Figma Variant2 check
    flexShrink: 0
  }
};
function ConnectionPage() {
  return /* @__PURE__ */ jsxs("div", { style: styles.pageContainer, children: [
    /* @__PURE__ */ jsx("div", { style: styles.headerWrapper, children: /* @__PURE__ */ jsxs(Link, { to: "/app/create-feed", style: styles.backLink, children: [
      /* @__PURE__ */ jsx(BackArrowIcon, {}),
      " Select connection"
    ] }) }),
    /* @__PURE__ */ jsxs("div", { style: styles.contentCard, children: [
      /* @__PURE__ */ jsxs("div", { style: styles.intro, children: [
        /* @__PURE__ */ jsx("h2", { style: styles.title, children: "Connection" }),
        /* @__PURE__ */ jsx("p", { style: styles.subtitle, children: "Select how to retrieve feed file from supplier/dropshipper" })
      ] }),
      /* @__PURE__ */ jsxs("div", { style: styles.controlsWrapper, children: [
        /* @__PURE__ */ jsxs("div", { style: styles.toolbar, children: [
          /* @__PURE__ */ jsxs("div", { style: styles.searchContainer, children: [
            /* @__PURE__ */ jsx("div", { style: styles.searchIcon, children: /* @__PURE__ */ jsx(SearchIcon$1, {}) }),
            /* @__PURE__ */ jsx("input", { type: "text", placeholder: "", style: styles.searchInput })
          ] }),
          /* @__PURE__ */ jsxs("button", { style: styles.filterBtn, children: [
            /* @__PURE__ */ jsx(FilterIcon$1, {}),
            " Filter ",
            /* @__PURE__ */ jsx(ChevronDownIcon$1, {})
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { style: styles.chipsRow, children: CHIPS.map((chip, idx) => /* @__PURE__ */ jsx("div", { style: styles.chip, children: chip.label }, idx)) })
      ] }),
      /* @__PURE__ */ jsx("div", { style: styles.sectionsWrapper, children: SECTIONS.map((section, sIdx) => /* @__PURE__ */ jsxs("div", { style: styles.sectionGroup, children: [
        /* @__PURE__ */ jsx("h3", { style: styles.sectionGroupTitle, children: section.title }),
        /* @__PURE__ */ jsx("div", { style: styles.gridRow, children: section.items.map((item) => /* @__PURE__ */ jsxs("div", { style: { ...styles.connectionCard, ...styles.cardWrapper }, children: [
          /* @__PURE__ */ jsx("div", { style: styles.cardIcon, children: /* @__PURE__ */ jsx(item.icon, {}) }),
          /* @__PURE__ */ jsxs("div", { style: styles.cardMeta, children: [
            /* @__PURE__ */ jsx("p", { style: styles.cardName, children: item.name }),
            /* @__PURE__ */ jsx("p", { style: styles.cardSub, children: item.sub })
          ] })
        ] }, item.id)) })
      ] }, sIdx)) })
    ] })
  ] });
}
const route10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ConnectionPage
}, Symbol.toStringTag, { value: "Module" }));
const links$2 = () => [{ rel: "stylesheet", href: dashboardStyles }];
const loader$3 = async ({ request }) => {
  return new Response(JSON.stringify({
    publicToken: "pk_live_51M0K8KAjCjTj5k5E",
    language: "English",
    timezone: "(GMT-05:00) Eastern Time (US & Canada)",
    settings: {
      quantityZeroAlert: 80,
      enableQuantityZeroCheck: true,
      removeProductAlert: 2,
      enableRemoveProductCheck: false
    }
  }), { headers: { "Content-Type": "application/json" } });
};
function Account() {
  const { publicToken, language, timezone, settings } = useLoaderData();
  const [quantityZeroAlert, setQuantityZeroAlert] = useState(settings.quantityZeroAlert);
  const [removeProductAlert, setRemoveProductAlert] = useState(settings.removeProductAlert);
  return /* @__PURE__ */ jsxs("div", { className: "db-page", children: [
    /* @__PURE__ */ jsxs("div", { className: "db-header", children: [
      /* @__PURE__ */ jsx("h1", { className: "db-header__title", children: "Manage account" }),
      /* @__PURE__ */ jsx("button", { className: "db-btn-primary", children: "Save" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "db-card-section", children: [
      /* @__PURE__ */ jsx("div", { className: "db-card-section__title", children: "Public token" }),
      /* @__PURE__ */ jsxs("div", { className: "db-field", children: [
        /* @__PURE__ */ jsx("label", { className: "db-label", children: "Public Token" }),
        /* @__PURE__ */ jsxs("div", { className: "db-input-group", children: [
          /* @__PURE__ */ jsx("input", { type: "text", className: "db-input", defaultValue: "Notification", readOnly: true, style: { paddingRight: "40px" } }),
          /* @__PURE__ */ jsx("button", { className: "db-copy-btn", children: /* @__PURE__ */ jsxs("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
            /* @__PURE__ */ jsx("rect", { x: "4.5", y: "4.5", width: "8", height: "8", rx: "1.5", stroke: "currentColor", strokeWidth: "1.2" }),
            /* @__PURE__ */ jsx("path", { d: "M7 3.5H3.5V10", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
            /* @__PURE__ */ jsx("path", { d: "M9 8.5H10.5", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
            /* @__PURE__ */ jsx("path", { d: "M10.5 7V10", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
            /* @__PURE__ */ jsx("circle", { cx: "10.5", cy: "8.5", r: "3", stroke: "currentColor", strokeWidth: "1.2" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "db-helper", children: "Use this public token to share your inventory with your buyers" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-field", style: { marginTop: "24px" }, children: [
        /* @__PURE__ */ jsx("span", { className: "db-label", style: { fontWeight: 400, marginBottom: "12px", display: "block" }, children: "Apply filters certain products to be shared with buyers" }),
        /* @__PURE__ */ jsxs("button", { className: "db-btn-secondary", children: [
          /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { d: "M7 3V11M3 7H11", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Apply filter"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "db-card-section", children: [
      /* @__PURE__ */ jsx("div", { className: "db-card-section__title", children: "Language and time zone" }),
      /* @__PURE__ */ jsxs("div", { className: "db-field", children: [
        /* @__PURE__ */ jsx("label", { className: "db-label", children: "Preferred language" }),
        /* @__PURE__ */ jsxs("select", { className: "db-input", defaultValue: language, children: [
          /* @__PURE__ */ jsx("option", { children: "English" }),
          /* @__PURE__ */ jsx("option", { children: "French" }),
          /* @__PURE__ */ jsx("option", { children: "Spanish" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-field", children: [
        /* @__PURE__ */ jsx("label", { className: "db-label", children: "Timezone" }),
        /* @__PURE__ */ jsxs("select", { className: "db-input", defaultValue: timezone, children: [
          /* @__PURE__ */ jsx("option", { children: "(GMT-05:00) Eastern Time (US & Canada)" }),
          /* @__PURE__ */ jsx("option", { children: "(GMT+07:00) Bangkok, Hanoi, Jakarta" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "db-card-section", children: [
      /* @__PURE__ */ jsx("div", { className: "db-card-section__title", children: "Alert setting" }),
      /* @__PURE__ */ jsxs("div", { className: "db-status-row", style: { gap: "24px" }, children: [
        /* @__PURE__ */ jsxs("div", { className: "db-status-card", style: { background: "#f9fafb", border: "1px solid #f1f1f1", borderRadius: "12px", padding: "24px", flex: 1 }, children: [
          /* @__PURE__ */ jsxs("div", { className: "db-field", children: [
            /* @__PURE__ */ jsx("label", { className: "db-label", children: "Quantity zero alert" }),
            /* @__PURE__ */ jsxs("div", { className: "db-input-group", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "number",
                  className: "db-input db-input--has-suffix",
                  value: quantityZeroAlert,
                  onChange: (e) => setQuantityZeroAlert(e.target.value)
                }
              ),
              /* @__PURE__ */ jsx("span", { className: "db-input-group__suffix", children: "%" })
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "db-helper", style: { minHeight: "40px" }, children: [
              "Halt process when ",
              /* @__PURE__ */ jsxs("strong", { children: [
                quantityZeroAlert,
                "%"
              ] }),
              " of products quantity set to zero. Once the selected above is reached, the update stops and a warning message is displayed."
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-switch-item", style: { alignItems: "flex-start" }, children: [
            /* @__PURE__ */ jsxs("label", { className: "db-checkbox", style: { marginTop: "2px", marginRight: "12px" }, children: [
              /* @__PURE__ */ jsx("input", { type: "checkbox", defaultChecked: settings.enableQuantityZeroCheck }),
              /* @__PURE__ */ jsx("span", { className: "db-checkbox-box", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", className: "db-checkbox-icon", children: /* @__PURE__ */ jsx("path", { d: "M20 6L9 17L4 12", stroke: "currentColor", strokeWidth: "4", strokeLinecap: "round", strokeLinejoin: "round" }) }) })
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "db-switch-label", style: { fontSize: "14px", lineHeight: "1.4", color: "var(--mc-text-primary)", margin: 0 }, children: [
              "When enabled - Safety check ON - sync will stop if over ",
              /* @__PURE__ */ jsxs("strong", { children: [
                quantityZeroAlert,
                "%"
              ] }),
              " of product quantities drop to zero"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "db-status-card", style: { background: "#f9fafb", border: "1px solid #f1f1f1", borderRadius: "12px", padding: "24px", flex: 1 }, children: [
          /* @__PURE__ */ jsxs("div", { className: "db-field", children: [
            /* @__PURE__ */ jsx("label", { className: "db-label", children: "Remove product alert" }),
            /* @__PURE__ */ jsxs("div", { className: "db-banner--warning", children: [
              /* @__PURE__ */ jsx("div", { className: "db-banner__icon", children: /* @__PURE__ */ jsxs("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", children: [
                /* @__PURE__ */ jsx("path", { d: "M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14z" }),
                /* @__PURE__ */ jsx("path", { d: "M8 11V7" }),
                /* @__PURE__ */ jsx("path", { d: "M8 4h.01" })
              ] }) }),
              /* @__PURE__ */ jsx("div", { className: "db-banner--content", children: /* @__PURE__ */ jsx("div", { className: "db-banner--title", children: "Lower threshold to prevent many products from being removed" }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "db-input-group", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "number",
                  className: "db-input db-input--has-suffix",
                  value: removeProductAlert,
                  onChange: (e) => setRemoveProductAlert(e.target.value)
                }
              ),
              /* @__PURE__ */ jsx("span", { className: "db-input-group__suffix", children: "%" })
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "db-helper", children: [
              "Halt process when ",
              /* @__PURE__ */ jsxs("strong", { children: [
                removeProductAlert,
                "%"
              ] }),
              " of products being removed. Once the threshold selected above is reached, removing products will stop and warning message is displayed."
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-switch-item", style: { alignItems: "flex-start" }, children: [
            /* @__PURE__ */ jsxs("label", { className: "db-checkbox", style: { marginTop: "2px", marginRight: "12px" }, children: [
              /* @__PURE__ */ jsx("input", { type: "checkbox", defaultChecked: settings.enableRemoveProductCheck }),
              /* @__PURE__ */ jsx("span", { className: "db-checkbox-box", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", className: "db-checkbox-icon", children: /* @__PURE__ */ jsx("path", { d: "M20 6L9 17L4 12", stroke: "currentColor", strokeWidth: "4", strokeLinecap: "round", strokeLinejoin: "round" }) }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { style: { flex: 1 }, children: [
              /* @__PURE__ */ jsx("span", { className: "db-switch-label", style: { fontSize: "14px", lineHeight: "1.4", display: "block", marginBottom: "4px", margin: 0, color: "var(--mc-text-primary)" }, children: "Use highest quantity value when same SKU detected from multiple feeds." }),
              /* @__PURE__ */ jsxs("span", { style: { fontSize: "13px", color: "var(--mc-text-link)", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }, children: [
                "Contact support to enable this option ",
                /* @__PURE__ */ jsx("a", { href: "#", style: { color: "var(--mc-text-link)", textDecoration: "none" }, children: "Learn more" }),
                /* @__PURE__ */ jsxs("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
                  /* @__PURE__ */ jsx("circle", { cx: "7", cy: "7", r: "5" }),
                  /* @__PURE__ */ jsx("path", { d: "M7 9V7", strokeLinecap: "round" }),
                  /* @__PURE__ */ jsx("circle", { cx: "7", cy: "5", r: "0.5", fill: "currentColor" })
                ] })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
const route11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Account,
  links: links$2,
  loader: loader$3
}, Symbol.toStringTag, { value: "Module" }));
const links$1 = () => [{ rel: "stylesheet", href: dashboardStyles }];
const loader$2 = async ({ request }) => {
  return new Response(JSON.stringify({
    plan: {
      name: "Trial",
      status: "8 days left",
      feedLimit: "1 / 3 (max)",
      productLimit: "9 / 10,000 (max)",
      minFrequency: "Every 24 hours"
    },
    credits: 0
  }), { headers: { "Content-Type": "application/json" } });
};
const CheckIcon = () => /* @__PURE__ */ jsx("div", { className: "db-icon-layered", children: /* @__PURE__ */ jsx("svg", { width: "100%", height: "100%", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z", fill: "#4A4A4A" }) }) });
const XIcon = () => /* @__PURE__ */ jsx("div", { className: "db-icon-layered", children: /* @__PURE__ */ jsx("svg", { width: "100%", height: "100%", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { d: "M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z", fill: "#4A4A4A" }) }) });
const UploadIcon = () => /* @__PURE__ */ jsx("div", { className: "db-icon-layered", children: /* @__PURE__ */ jsx("svg", { width: "100%", height: "100%", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { fillRule: "evenodd", d: "M5.5 17a4.5 4.5 0 01-1.44-8.765 4.5 4.5 0 018.302-3.046 3.5 3.5 0 014.504 4.272A4 4 0 0115 17H5.5zm3.75-2.75a.75.75 0 001.5 0V9.66l1.95 2.1a.75.75 0 101.1-1.02l-3.25-3.5a.75.75 0 00-1.1 0l-3.25 3.5a.75.75 0 101.1 1.02l1.95-2.1v4.59z", clipRule: "evenodd", fill: "#5C0C81" }) }) });
const ExportIcon = () => /* @__PURE__ */ jsx("div", { className: "db-icon-layered", children: /* @__PURE__ */ jsx("svg", { width: "100%", height: "100%", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("path", { fillRule: "evenodd", d: "M5.5 17a4.5 4.5 0 01-1.44-8.765 4.5 4.5 0 018.302-3.046 3.5 3.5 0 014.504 4.272A4 4 0 0115 17H5.5zm3.75-2.75a.75.75 0 001.5 0V9.66l1.95 2.1a.75.75 0 101.1-1.02l-3.25-3.5a.75.75 0 00-1.1 0l-3.25 3.5a.75.75 0 101.1 1.02l1.95-2.1v4.59z", clipRule: "evenodd", fill: "#0A6177" }) }) });
const EditIcon = () => /* @__PURE__ */ jsx("div", { className: "db-icon-layered", children: /* @__PURE__ */ jsxs("svg", { width: "100%", height: "100%", viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsx("path", { d: "M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z", fill: "#706910" }),
  /* @__PURE__ */ jsx("path", { d: "M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0010 3H4.75A2.75 2.75 0 002 5.75v9.5A2.75 2.75 0 004.75 18h9.5A2.75 2.75 0 0017 15.25V10a.75.75 0 00-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5z", fill: "#706910" })
] }) });
function Billing() {
  const { plan, credits } = useLoaderData();
  return /* @__PURE__ */ jsxs("div", { className: "db-page", children: [
    /* @__PURE__ */ jsx("h1", { className: "db-header__title", style: { marginBottom: "24px" }, children: "Billing" }),
    /* @__PURE__ */ jsxs("div", { className: "db-card-section", children: [
      /* @__PURE__ */ jsx("div", { className: "db-header", style: { marginBottom: "20px" }, children: /* @__PURE__ */ jsx("div", { className: "db-card-section__title", style: { marginBottom: 0 }, children: "Monthly plan – continuous sync" }) }),
      /* @__PURE__ */ jsxs("div", { className: "db-gray-box", style: { marginBottom: "20px" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "80px" }, children: [
          /* @__PURE__ */ jsx("span", { className: "db-info-label", style: { fontWeight: 400 }, children: "Current plan" }),
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "7px" }, children: [
            /* @__PURE__ */ jsx("span", { style: { fontSize: "14px", fontWeight: 700, lineHeight: "1.2" }, children: plan.name }),
            /* @__PURE__ */ jsxs("span", { style: { fontSize: "14px", color: "var(--mc-text-primary)" }, children: [
              "(",
              plan.status,
              ")"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("button", { className: "db-btn-secondary", style: { height: "28px", fontSize: "12px", padding: "6px 12px", background: "#303030", color: "white", border: "none" }, children: "Manage plan" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-info-row", style: { marginBottom: "20px" }, children: [
        /* @__PURE__ */ jsx("div", { className: "db-info-label", children: "Plan limits" }),
        /* @__PURE__ */ jsxs("div", { className: "db-limit-stack", children: [
          /* @__PURE__ */ jsxs("div", { className: "db-limit-item", children: [
            /* @__PURE__ */ jsxs("div", { className: "db-limit-main", children: [
              /* @__PURE__ */ jsx("span", { style: { fontWeight: 400 }, children: "Feed limit:" }),
              " ",
              plan.feedLimit
            ] }),
            /* @__PURE__ */ jsx("div", { className: "db-limit-sub", children: "Total number of update / export feeds" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-limit-item", children: [
            /* @__PURE__ */ jsxs("div", { className: "db-limit-main", children: [
              /* @__PURE__ */ jsx("span", { style: { fontWeight: 400 }, children: "Total products:" }),
              " ",
              plan.productLimit
            ] }),
            /* @__PURE__ */ jsx("div", { className: "db-limit-sub", children: "Total products scanned, filter reduce count" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-limit-item", children: [
            /* @__PURE__ */ jsxs("div", { className: "db-limit-main", children: [
              /* @__PURE__ */ jsx("span", { style: { fontWeight: 400 }, children: "Minimum frequency sync:" }),
              " ",
              plan.minFrequency
            ] }),
            /* @__PURE__ */ jsx("div", { className: "db-limit-sub", children: "Sets the minimum sync interval per feed" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-info-row", children: [
        /* @__PURE__ */ jsx("div", { className: "db-info-label", children: "Included" }),
        /* @__PURE__ */ jsxs("div", { className: "db-included-stack", children: [
          /* @__PURE__ */ jsxs("div", { className: "db-included-item", children: [
            /* @__PURE__ */ jsx(CheckIcon, {}),
            /* @__PURE__ */ jsxs("div", { className: "db-feature-pill", children: [
              /* @__PURE__ */ jsx("div", { className: "db-icon-circle", style: { background: "#d188f3" }, children: /* @__PURE__ */ jsx(UploadIcon, {}) }),
              /* @__PURE__ */ jsx("span", { className: "db-check-text db-check-text--bold", children: "Update" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-included-item", children: [
            /* @__PURE__ */ jsx(CheckIcon, {}),
            /* @__PURE__ */ jsxs("div", { className: "db-feature-pill", children: [
              /* @__PURE__ */ jsx("div", { className: "db-icon-circle", style: { background: "#b7ecf9" }, children: /* @__PURE__ */ jsx(ExportIcon, {}) }),
              /* @__PURE__ */ jsx("span", { className: "db-check-text db-check-text--bold", children: "Export" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-included-item db-included-item--align-start", children: [
            /* @__PURE__ */ jsx(CheckIcon, {}),
            /* @__PURE__ */ jsx("span", { className: "db-check-text", children: "Monthly plan for continous access to update/export/remove. No extra credits needed" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "db-card-section", children: [
      /* @__PURE__ */ jsx("div", { className: "db-header", style: { marginBottom: "20px" }, children: /* @__PURE__ */ jsx("div", { className: "db-card-section__title", style: { marginBottom: 0 }, children: "Pay as you add products" }) }),
      /* @__PURE__ */ jsxs("div", { className: "db-gray-box", style: { marginBottom: "20px" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "80px" }, children: [
          /* @__PURE__ */ jsx("span", { className: "db-info-label", style: { fontWeight: 400 }, children: "Credit(s)" }),
          /* @__PURE__ */ jsx("div", { style: { display: "flex", flexDirection: "column" }, children: /* @__PURE__ */ jsx("span", { style: { fontSize: "14px", fontWeight: 700 }, children: credits }) })
        ] }),
        /* @__PURE__ */ jsx("button", { className: "db-btn-secondary", style: { height: "28px", fontSize: "12px", padding: "6px 12px", background: "#c70a24", color: "white", border: "none" }, children: "Buy credits(s)" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-info-row", children: [
        /* @__PURE__ */ jsx("div", { className: "db-info-label", children: "Included" }),
        /* @__PURE__ */ jsxs("div", { className: "db-included-stack", children: [
          /* @__PURE__ */ jsxs("div", { className: "db-included-item", children: [
            /* @__PURE__ */ jsx(CheckIcon, {}),
            /* @__PURE__ */ jsxs("div", { className: "db-feature-pill", children: [
              /* @__PURE__ */ jsx("div", { className: "db-icon-circle", style: { background: "#f4efa8" }, children: /* @__PURE__ */ jsx(EditIcon, {}) }),
              /* @__PURE__ */ jsx("span", { className: "db-check-text db-check-text--bold", children: "Add" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-included-item", children: [
            /* @__PURE__ */ jsx(CheckIcon, {}),
            /* @__PURE__ */ jsx("span", { className: "db-check-text", children: "Purchase anytime to add new products" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-included-item", children: [
            /* @__PURE__ */ jsx(XIcon, {}),
            /* @__PURE__ */ jsx("span", { className: "db-check-text", children: "Not used for update/export/remove" })
          ] })
        ] })
      ] })
    ] })
  ] });
}
const route12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Billing,
  links: links$1,
  loader: loader$2
}, Symbol.toStringTag, { value: "Module" }));
const links = () => [{ rel: "stylesheet", href: dashboardStyles }];
const loader$1 = async ({ request }) => {
  return new Response(JSON.stringify({
    storeUrl: "xq3e02-aa",
    planName: "Trial Plan",
    planDaysLeft: 8,
    totalProducts: 9,
    maxProducts: 1e4,
    credits: 0
  }), { headers: { "Content-Type": "application/json" } });
};
const ALL_FEEDS = [
  { id: 1, name: "file-chinh-sua", type: "Update", connection: "Upload File", status: "Ready", automatic: "No Automatic", iconType: "update" },
  { id: 2, name: "product-export-01", type: "Export", connection: "Google Sheet", status: "Ready", automatic: "No Automatic", iconType: "export" },
  { id: 3, name: "new-products-feed", type: "Add", connection: "Upload File", status: "Ready", automatic: "No Automatic", iconType: "add" },
  { id: 4, name: "bulk-edit-prices", type: "Bulk Product Edit", connection: "Upload File", status: "Ready", automatic: "No Automatic", iconType: "bulk" },
  { id: 5, name: "remove-old-items", type: "Remove", connection: "Upload File", status: "Ready", automatic: "No Automatic", iconType: "remove" }
];
function ExternalLinkIcon() {
  return /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", children: [
    /* @__PURE__ */ jsx("path", { d: "M15 10.833V15.833C15 16.275 14.824 16.699 14.512 17.012C14.199 17.324 13.775 17.5 13.333 17.5H4.167C3.725 17.5 3.301 17.324 2.988 17.012C2.676 16.699 2.5 16.275 2.5 15.833V6.667C2.5 6.225 2.676 5.801 2.988 5.488C3.301 5.176 3.725 5 4.167 5H9.167", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M12.5 2.5H17.5V7.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M8.333 11.667L17.5 2.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function ReceiptIcon() {
  return /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", children: [
    /* @__PURE__ */ jsx("path", { d: "M15 2.5L17.5 5V17.5L15 15.833L12.5 17.5L10 15.833L7.5 17.5L5 15.833L2.5 17.5V5L5 2.5H15Z", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M8.333 8.333H11.667", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M8.333 11.667H11.667", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" })
  ] });
}
function ChevronDownIcon({ isOpen }) {
  return /* @__PURE__ */ jsx("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", style: { transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }, children: /* @__PURE__ */ jsx("path", { d: "M5 7.5L10 12.5L15 7.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function SearchIcon() {
  return /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", children: [
    /* @__PURE__ */ jsx("path", { d: "M9.167 15.833C12.849 15.833 15.833 12.849 15.833 9.167C15.833 5.485 12.849 2.5 9.167 2.5C5.485 2.5 2.5 5.485 2.5 9.167C2.5 12.849 5.485 15.833 9.167 15.833Z", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M17.5 17.5L13.875 13.875", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function FilterIcon() {
  return /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", children: [
    /* @__PURE__ */ jsx("path", { d: "M2.5 5H17.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M5 10H15", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M8.333 15H11.667", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
  ] });
}
function EditPencilIcon() {
  return /* @__PURE__ */ jsx("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M14.166 2.501C14.385 2.282 14.645 2.108 14.931 1.99C15.217 1.872 15.523 1.811 15.833 1.811C16.142 1.811 16.449 1.872 16.735 1.99C17.021 2.108 17.28 2.282 17.499 2.501C17.718 2.72 17.892 2.98 18.01 3.266C18.129 3.552 18.19 3.858 18.19 4.168C18.19 4.477 18.129 4.784 18.01 5.07C17.892 5.356 17.718 5.615 17.499 5.834L6.249 17.084L1.666 18.334L2.916 13.751L14.166 2.501Z", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function InfoIcon() {
  return /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", children: [
    /* @__PURE__ */ jsx("path", { d: "M10 18.333C14.602 18.333 18.333 14.602 18.333 10C18.333 5.397 14.602 1.667 10 1.667C5.398 1.667 1.667 5.397 1.667 10C1.667 14.602 5.398 18.333 10 18.333Z", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M10 13.333V10", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ jsx("path", { d: "M10 6.667H10.008", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function ThreeDotsIcon() {
  return /* @__PURE__ */ jsxs("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", children: [
    /* @__PURE__ */ jsx("circle", { cx: "10", cy: "4", r: "1.5", fill: "currentColor" }),
    /* @__PURE__ */ jsx("circle", { cx: "10", cy: "10", r: "1.5", fill: "currentColor" }),
    /* @__PURE__ */ jsx("circle", { cx: "10", cy: "16", r: "1.5", fill: "currentColor" })
  ] });
}
const FEED_ICON_CONFIG = {
  update: {
    bg: "#d188f3",
    // Purple
    icon: "update",
    fg: "#5C0C81"
  },
  export: {
    bg: "#b7ecf9",
    // Light Blue
    icon: "export",
    fg: "#0A6177"
  },
  bulk: {
    bg: "#88a8f3",
    // Blue
    icon: "pencil",
    fg: "#092972"
  },
  remove: {
    bg: "#dfdede",
    // Grey
    icon: "trash",
    fg: "#727171"
  },
  add: {
    bg: "#f4efa8",
    // Yellow
    icon: "pencil",
    fg: "#706910"
  }
};
function FeedCircleIcon({ iconType }) {
  const config = FEED_ICON_CONFIG[iconType] || FEED_ICON_CONFIG.update;
  const icons = {
    update: /* @__PURE__ */ jsxs("svg", { width: "14", height: "14", viewBox: "0 0 20 20", fill: "none", children: [
      /* @__PURE__ */ jsx("g", { transform: "translate(3.5, 3.5)", children: /* @__PURE__ */ jsx("path", { d: "M13 2.76C13 2.95891 12.921 3.14968 12.7803 3.29033C12.6397 3.43098 12.4489 3.51 12.25 3.51C12.0511 3.51 11.8603 3.43098 11.7197 3.29033C11.579 3.14968 11.5 2.95891 11.5 2.76V2.25C11.5 2.05109 11.421 1.86032 11.2803 1.71967C11.1397 1.57902 10.9489 1.5 10.75 1.5H2.25C2.05109 1.5 1.86032 1.57902 1.71967 1.71967C1.57902 1.86032 1.5 2.05109 1.5 2.25V2.76C1.5 2.95891 1.42098 3.14968 1.28033 3.29033C1.13968 3.43098 0.948912 3.51 0.75 3.51C0.551088 3.51 0.360322 3.43098 0.21967 3.29033C0.0790177 3.14968 0 2.95891 0 2.76V2.25C0 1.65326 0.237053 1.08097 0.65901 0.65901C1.08097 0.237053 1.65326 0 2.25 0H10.75C11.3467 0 11.919 0.237053 12.341 0.65901C12.7629 1.08097 13 1.65326 13 2.25V2.76Z", fill: config.fg }) }),
      /* @__PURE__ */ jsx("g", { transform: "translate(6.25, 6.76)", children: /* @__PURE__ */ jsx("path", { d: "M4.49953 9.24934C4.49953 9.44825 4.42052 9.63902 4.27986 9.77967C4.13921 9.92032 3.94845 9.99934 3.74953 9.99934C3.55062 9.99934 3.35986 9.92032 3.2192 9.77967C3.07855 9.63902 2.99953 9.44825 2.99953 9.24934V2.55934L1.27953 4.27934C1.20993 4.34894 1.1273 4.40415 1.03637 4.44182C0.945429 4.47949 0.847963 4.49887 0.749533 4.49887C0.651103 4.49887 0.553637 4.47949 0.462699 4.44182C0.371762 4.40415 0.289134 4.34894 0.219533 4.27934C0.149932 4.20974 0.0947226 4.12711 0.057055 4.03617C0.0193874 3.94524 -7.33362e-10 3.84777 0 3.74934C7.33362e-10 3.65091 0.0193874 3.55344 0.057055 3.46251C0.0947226 3.37157 0.149932 3.28894 0.219533 3.21934L3.21953 0.21934C3.36016 0.0788894 3.55078 0 3.74953 0C3.94828 0 4.13891 0.0788894 4.27953 0.21934L7.27953 3.21934C7.34913 3.28894 7.40434 3.37157 7.44201 3.46251C7.47968 3.55344 7.49907 3.65091 7.49907 3.74934C7.49907 3.84777 7.47968 3.94524 7.44201 4.03617C7.40434 4.12711 7.34913 4.20974 7.27953 4.27934C7.20993 4.34894 7.1273 4.40415 7.03637 4.44182C6.94543 4.47949 6.84796 4.49887 6.74953 4.49887C6.6511 4.49887 6.55364 4.47949 6.4627 4.44182C6.37176 4.40415 6.28913 4.34894 6.21953 4.27934L4.49953 2.55934V9.24934Z", fill: config.fg }) })
    ] }),
    export: /* @__PURE__ */ jsxs("svg", { width: "14", height: "14", viewBox: "0 0 20 20", fill: "none", children: [
      /* @__PURE__ */ jsx("g", { transform: "translate(6.25, 3.5)", children: /* @__PURE__ */ jsx("path", { d: "M4.49953 9.24934C4.49953 9.44825 4.42052 9.63902 4.27986 9.77967C4.13921 9.92032 3.94845 9.99934 3.74953 9.99934C3.55062 9.99934 3.35986 9.92032 3.2192 9.77967C3.07855 9.63902 2.99953 9.44825 2.99953 9.24934V2.55934L1.27953 4.27934C1.20993 4.34894 1.1273 4.40415 1.03637 4.44182C0.945429 4.47949 0.847963 4.49887 0.749533 4.49887C0.651103 4.49887 0.553637 4.47949 0.462699 4.44182C0.371762 4.40415 0.289134 4.34894 0.219533 4.27934C0.149932 4.20974 0.0947226 4.12711 0.057055 4.03617C0.0193874 3.94524 -1.46672e-09 3.84777 0 3.74934C1.46672e-09 3.65091 0.0193874 3.55344 0.057055 3.46251C0.0947226 3.37157 0.149932 3.28894 0.219533 3.21934L3.21953 0.21934C3.36016 0.0788896 3.55078 0 3.74953 0C3.94828 0 4.13891 0.0788896 4.27953 0.21934L7.27953 3.21934C7.34913 3.28894 7.40434 3.37157 7.44201 3.46251C7.47968 3.55344 7.49907 3.65091 7.49907 3.74934C7.49907 3.84777 7.47968 3.94524 7.44201 4.03617C7.40434 4.12711 7.34913 4.20974 7.27953 4.27934C7.20993 4.34894 7.1273 4.40415 7.03637 4.44182C6.94543 4.47949 6.84796 4.49887 6.74953 4.49887C6.6511 4.49887 6.55364 4.47949 6.4627 4.44182C6.37176 4.40415 6.28913 4.34894 6.21953 4.27934L4.49953 2.55934V9.24934Z", fill: config.fg }) }),
      /* @__PURE__ */ jsx("g", { transform: "translate(3.5, 13)", children: /* @__PURE__ */ jsx("path", { d: "M13 0.75C13 0.551088 12.921 0.360323 12.7803 0.21967C12.6397 0.079018 12.4489 0 12.25 0C12.0511 0 11.8603 0.079018 11.7197 0.21967C11.579 0.360323 11.5 0.551088 11.5 0.75V1.51C11.5 1.70891 11.421 1.89968 11.2803 2.04033C11.1397 2.18098 10.9489 2.26 10.75 2.26H2.25C2.05109 2.26 1.86032 2.18098 1.71967 2.04033C1.57902 1.89968 1.5 1.70891 1.5 1.51V0.75C1.5 0.551088 1.42098 0.360323 1.28033 0.21967C1.13968 0.079018 0.948912 0 0.75 0C0.551088 0 0.360322 0.079018 0.21967 0.21967C0.0790177 0.360323 0 0.551088 0 0.75V1.51C0 2.10674 0.237053 2.67903 0.65901 3.10099C1.08097 3.52295 1.65326 3.76 2.25 3.76H10.75C11.3467 3.76 11.919 3.52295 12.341 3.10099C12.7629 2.67903 13 2.10674 13 1.51V0.75Z", fill: config.fg }) })
    ] }),
    pencil: /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 20 20", fill: "none", children: /* @__PURE__ */ jsx("g", { transform: "translate(3.5, 3.55)", children: /* @__PURE__ */ jsx("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12.155 0.789109C11.9048 0.538931 11.6078 0.340479 11.281 0.205083C10.9541 0.0696875 10.6038 0 10.25 0C9.89621 0 9.54588 0.0696875 9.21902 0.205083C8.89215 0.340479 8.59516 0.538931 8.345 0.789109L7.746 1.38811L7.737 1.37911L6.677 2.43911L6.686 2.44911L0.806 8.32911C0.290209 8.84461 0.000288342 9.54387 0 10.2731V12.1951C0 12.394 0.0790177 12.5848 0.21967 12.7254C0.360322 12.8661 0.551088 12.9451 0.75 12.9451H2.672C3.40123 12.9448 4.1005 12.6549 4.616 12.1391L12.156 4.59911C12.4062 4.34895 12.6046 4.05195 12.74 3.72509C12.8754 3.39823 12.9451 3.0479 12.9451 2.69411C12.9451 2.34031 12.8754 1.98999 12.74 1.66312C12.6046 1.33626 12.4062 1.03927 12.156 0.789109H12.155ZM7.746 3.50911L1.866 9.38911C1.74993 9.50521 1.65787 9.64303 1.59507 9.7947C1.53228 9.94638 1.49997 10.1089 1.5 10.2731V11.4451H2.672C3.003 11.4451 3.322 11.3131 3.555 11.0791L9.435 5.19911L7.746 3.50911ZM10.496 4.13811L11.095 3.53911C11.3043 3.31207 11.4176 3.01289 11.4114 2.70418C11.4051 2.39546 11.2796 2.10114 11.0613 1.8828C10.843 1.66447 10.5486 1.53903 10.2399 1.53275C9.93122 1.52647 9.63204 1.63983 9.405 1.84911L8.807 2.44911L10.496 4.13811Z", fill: config.fg }) }) }),
    trash: /* @__PURE__ */ jsxs("svg", { width: "14", height: "14", viewBox: "0 0 20 20", fill: "none", children: [
      /* @__PURE__ */ jsx("g", { transform: "translate(10.75, 8.25)", children: /* @__PURE__ */ jsx("path", { d: "M0.75 0C0.948912 0 1.13968 0.0790175 1.28033 0.21967C1.42098 0.360322 1.5 0.551088 1.5 0.75V5C1.5 5.19891 1.42098 5.38968 1.28033 5.53033C1.13968 5.67098 0.948912 5.75 0.75 5.75C0.551088 5.75 0.360323 5.67098 0.21967 5.53033C0.079018 5.38968 0 5.19891 0 5V0.75C0 0.551088 0.079018 0.360322 0.21967 0.21967C0.360323 0.0790175 0.551088 0 0.75 0Z", fill: config.fg }) }),
      /* @__PURE__ */ jsx("g", { transform: "translate(7.75, 8.25)", children: /* @__PURE__ */ jsx("path", { d: "M1.5 0.75C1.5 0.551088 1.42098 0.360322 1.28033 0.21967C1.13968 0.0790175 0.948912 0 0.75 0C0.551088 0 0.360322 0.0790175 0.21967 0.21967C0.0790175 0.360322 0 0.551088 0 0.75V5C0 5.19891 0.0790175 5.38968 0.21967 5.53033C0.360322 5.67098 0.551088 5.75 0.75 5.75C0.948912 5.75 1.13968 5.67098 1.28033 5.53033C1.42098 5.38968 1.5 5.19891 1.5 5V0.75Z", fill: config.fg }) }),
      /* @__PURE__ */ jsx("g", { transform: "translate(3.5, 2.5)", children: /* @__PURE__ */ jsx("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M3.75 2.75C3.75 2.02065 4.03973 1.32118 4.55546 0.805456C5.07118 0.289731 5.77065 0 6.5 0C7.22935 0 7.92882 0.289731 8.44454 0.805456C8.96027 1.32118 9.25 2.02065 9.25 2.75H12.25C12.4489 2.75 12.6397 2.82902 12.7803 2.96967C12.921 3.11032 13 3.30109 13 3.5C13 3.69891 12.921 3.88968 12.7803 4.03033C12.6397 4.17098 12.4489 4.25 12.25 4.25H11.5V9.7C11.5 11.38 11.5 12.22 11.173 12.862C10.8854 13.4265 10.4265 13.8854 9.862 14.173C9.22 14.5 8.38 14.5 6.7 14.5H6.3C4.62 14.5 3.78 14.5 3.138 14.173C2.57354 13.8854 2.11462 13.4265 1.827 12.862C1.5 12.22 1.5 11.38 1.5 9.7V4.25H0.75C0.551088 4.25 0.360322 4.17098 0.21967 4.03033C0.0790177 3.88968 0 3.69891 0 3.5C0 3.30109 0.0790177 3.11032 0.21967 2.96967C0.360322 2.82902 0.551088 2.75 0.75 2.75H3.75ZM5.25 2.75C5.25 2.41848 5.3817 2.10054 5.61612 1.86612C5.85054 1.6317 6.16848 1.5 6.5 1.5C6.83152 1.5 7.14946 1.6317 7.38388 1.86612C7.6183 2.10054 7.75 2.41848 7.75 2.75H5.25ZM3 4.25H10V9.7C10 10.565 9.999 11.123 9.964 11.548C9.931 11.956 9.874 12.107 9.836 12.181C9.69224 12.463 9.46297 12.6922 9.181 12.836C9.107 12.874 8.956 12.931 8.548 12.964C8.123 12.999 7.565 13 6.7 13H6.3C5.435 13 4.877 12.999 4.452 12.964C4.044 12.931 3.893 12.874 3.819 12.836C3.53666 12.6924 3.30702 12.4631 3.163 12.181C3.126 12.107 3.069 11.956 3.036 11.548C3.001 11.123 3 10.565 3 9.7V4.25Z", fill: config.fg }) })
    ] })
  };
  return /* @__PURE__ */ jsx("div", { className: "db-feed-icon-circle", style: { background: config.bg }, children: icons[config.icon] });
}
function TextField({ text }) {
  return /* @__PURE__ */ jsx("div", { className: "db-textfield", children: /* @__PURE__ */ jsx("span", { className: "db-textfield__text", children: text }) });
}
const TABS = [
  { key: "all", label: "All" },
  { key: "add", label: "Add" },
  { key: "update", label: "Update" },
  { key: "export", label: "Export" },
  { key: "remove", label: "Remove" },
  { key: "bulk", label: "Bulk Edit" }
];
function Dashboard() {
  const { storeUrl, planName, planDaysLeft, totalProducts, maxProducts, credits } = useLoaderData();
  const [activeTab, setActiveTab] = useState("all");
  const [expandedFeedId, setExpandedFeedId] = useState(null);
  const navigate = useNavigate();
  const filteredFeeds = activeTab === "all" ? ALL_FEEDS : ALL_FEEDS.filter((f) => f.iconType === activeTab);
  return /* @__PURE__ */ jsxs("div", { className: "db-page", children: [
    /* @__PURE__ */ jsxs("div", { className: "db-header", children: [
      /* @__PURE__ */ jsx("h1", { className: "db-header__title", children: "Dashboard" }),
      /* @__PURE__ */ jsx("button", { className: "db-btn-primary", onClick: () => navigate("/app/create-feed"), children: "Create new feed" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "db-status-row", children: [
      /* @__PURE__ */ jsxs("div", { className: "db-status-card", children: [
        /* @__PURE__ */ jsx("div", { className: "db-status-card__label-row", children: /* @__PURE__ */ jsx("p", { className: "db-status-card__label", children: "Store name" }) }),
        /* @__PURE__ */ jsxs("div", { className: "db-status-card__value-row", children: [
          /* @__PURE__ */ jsx("span", { className: "db-status-card__value db-status-card__value--link", children: storeUrl }),
          /* @__PURE__ */ jsx("a", { href: `https://${storeUrl}.myshopify.com`, target: "_blank", rel: "noopener noreferrer", className: "db-status-card__icon", children: /* @__PURE__ */ jsx(ExternalLinkIcon, {}) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-status-card", children: [
        /* @__PURE__ */ jsx("div", { className: "db-status-card__label-row", children: /* @__PURE__ */ jsx("p", { className: "db-status-card__label", children: "Current plan:" }) }),
        /* @__PURE__ */ jsx("div", { className: "db-status-card__value-row", children: /* @__PURE__ */ jsxs("span", { className: "db-status-card__value", children: [
          planName,
          " – ",
          planDaysLeft,
          " day(s) left"
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-status-card", children: [
        /* @__PURE__ */ jsx("div", { className: "db-status-card__label-row", children: /* @__PURE__ */ jsx("p", { className: "db-status-card__label", children: "Total products:" }) }),
        /* @__PURE__ */ jsx("div", { className: "db-status-card__value-row", children: /* @__PURE__ */ jsxs("span", { className: "db-status-card__value", children: [
          totalProducts,
          " / ",
          maxProducts.toLocaleString(),
          " (max)"
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-status-card", children: [
        /* @__PURE__ */ jsx("div", { className: "db-status-card__label-row", children: /* @__PURE__ */ jsx("p", { className: "db-status-card__label", children: "Creadit(s)" }) }),
        /* @__PURE__ */ jsx("div", { className: "db-status-card__value-row", children: /* @__PURE__ */ jsx("span", { className: "db-status-card__value", children: credits }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-status-card db-status-card--billing", children: [
        /* @__PURE__ */ jsx("div", { className: "db-status-card__label-row", children: /* @__PURE__ */ jsx("span", { className: "db-status-card__icon", children: /* @__PURE__ */ jsx(ReceiptIcon, {}) }) }),
        /* @__PURE__ */ jsx("div", { className: "db-status-card__value-row", children: /* @__PURE__ */ jsx(Link, { to: "/app/billing", className: "db-status-card__value db-status-card__value--link", children: "View Billing" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "db-main-content", children: [
      /* @__PURE__ */ jsxs("div", { className: "db-toolbar__row", children: [
        /* @__PURE__ */ jsx("div", { className: "db-tabs", children: TABS.map((tab) => /* @__PURE__ */ jsx(
          "button",
          {
            className: `db-tab ${activeTab === tab.key ? "db-tab--active" : ""}`,
            onClick: () => {
              setActiveTab(tab.key);
              setExpandedFeedId(null);
            },
            children: tab.label
          },
          tab.key
        )) }),
        /* @__PURE__ */ jsxs("div", { className: "db-toolbar__actions", children: [
          /* @__PURE__ */ jsxs("div", { className: "db-search-wrapper", children: [
            /* @__PURE__ */ jsx("div", { className: "db-search-icon", children: /* @__PURE__ */ jsx(SearchIcon, {}) }),
            /* @__PURE__ */ jsx("input", { type: "text", className: "db-search-input", placeholder: "Search" })
          ] }),
          /* @__PURE__ */ jsx("button", { className: "db-btn-filter", children: /* @__PURE__ */ jsx(FilterIcon, {}) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-feed-table", children: [
        /* @__PURE__ */ jsxs("div", { className: "db-table-header", children: [
          /* @__PURE__ */ jsx("div", { className: "db-feed-col-header", children: "Feed Name" }),
          /* @__PURE__ */ jsx("div", { className: "db-feed-col-header", children: "Connection" }),
          /* @__PURE__ */ jsx("div", { className: "db-feed-col-header", children: "Status" }),
          /* @__PURE__ */ jsx("div", { className: "db-feed-col-header", children: "Automatic" })
        ] }),
        filteredFeeds.map((feed, index) => /* @__PURE__ */ jsx(
          FeedItem,
          {
            feed,
            index,
            isExpanded: expandedFeedId === feed.id,
            onToggle: () => setExpandedFeedId(expandedFeedId === feed.id ? null : feed.id)
          },
          feed.id
        ))
      ] })
    ] })
  ] });
}
function FeedItem({ feed, index, isExpanded, onToggle }) {
  const rowBg = index % 2 === 0 ? "db-feed-row--white" : "db-feed-row--grey";
  const expandedRowClass = isExpanded ? "db-feed-row--grey db-feed-row--expanded" : rowBg;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: `db-feed-row ${expandedRowClass}`, onClick: onToggle, children: [
      /* @__PURE__ */ jsx("div", { className: "db-feed-col--chevron", children: /* @__PURE__ */ jsx(ChevronDownIcon, { isOpen: isExpanded }) }),
      /* @__PURE__ */ jsxs("div", { className: "db-feed-cols", children: [
        /* @__PURE__ */ jsxs("div", { className: "db-feed-col--name", children: [
          /* @__PURE__ */ jsx(FeedCircleIcon, { iconType: feed.iconType }),
          /* @__PURE__ */ jsxs("div", { className: "db-feed-text-group", children: [
            /* @__PURE__ */ jsx("span", { className: "db-feed-title", children: feed.name }),
            /* @__PURE__ */ jsx("span", { className: "db-feed-subtitle", children: feed.type })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "db-feed-col", children: feed.connection }),
        /* @__PURE__ */ jsx("div", { className: "db-feed-col", children: /* @__PURE__ */ jsx("span", { className: "db-badge", children: feed.status }) }),
        /* @__PURE__ */ jsx("div", { className: "db-feed-col", children: feed.automatic })
      ] }),
      !isExpanded && /* @__PURE__ */ jsx("div", { className: "db-feed-col--menu", children: /* @__PURE__ */ jsx(ThreeDotsIcon, {}) })
    ] }),
    isExpanded && /* @__PURE__ */ jsx("div", { className: "db-feed-expanded", children: /* @__PURE__ */ jsxs("div", { className: "db-detail-cols", children: [
      /* @__PURE__ */ jsxs("div", { className: "db-detail-card", children: [
        /* @__PURE__ */ jsxs("div", { className: "db-detail-card__header", children: [
          /* @__PURE__ */ jsx("span", { className: "db-detail-card__title", children: "Matching column (1)" }),
          /* @__PURE__ */ jsxs("button", { className: "db-detail-card__edit", children: [
            "Edit ",
            /* @__PURE__ */ jsx(EditPencilIcon, {})
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "db-detail-card__body", children: [
          /* @__PURE__ */ jsx("div", { style: { fontSize: 14, color: "#303030" }, children: "SKU (Variant's SKU)" }),
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "flex-end", gap: 8 }, children: [
            /* @__PURE__ */ jsx("span", { className: "db-detail-big-number", children: "10" }),
            /* @__PURE__ */ jsx("span", { className: "db-detail-sub-label", children: "Product key separator" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-banner", children: [
            /* @__PURE__ */ jsx("div", { className: "db-banner__icon", children: /* @__PURE__ */ jsx(InfoIcon, {}) }),
            /* @__PURE__ */ jsx("div", { className: "db-banner__text", children: "Update duplicate product with same product identifier" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-detail-card", children: [
        /* @__PURE__ */ jsxs("div", { className: "db-detail-card__header", children: [
          /* @__PURE__ */ jsx("span", { className: "db-detail-card__title", children: "Filter" }),
          /* @__PURE__ */ jsxs("button", { className: "db-detail-card__edit", children: [
            "Edit ",
            /* @__PURE__ */ jsx(EditPencilIcon, {})
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "db-detail-card__body", children: [
          /* @__PURE__ */ jsx("div", { className: "db-detail-filter-label", children: "Store product filter:" }),
          /* @__PURE__ */ jsxs("div", { className: "db-detail-filter-row", children: [
            /* @__PURE__ */ jsx(TextField, { text: "Published" }),
            /* @__PURE__ */ jsx("span", { className: "db-detail-equa", children: "equa to" }),
            /* @__PURE__ */ jsx(TextField, { text: "Any" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "db-detail-card", children: [
        /* @__PURE__ */ jsxs("div", { className: "db-detail-card__header", children: [
          /* @__PURE__ */ jsx("span", { className: "db-detail-card__title", children: "Advanced settings (0)" }),
          /* @__PURE__ */ jsxs("button", { className: "db-detail-card__edit", children: [
            "Edit ",
            /* @__PURE__ */ jsx(EditPencilIcon, {})
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "db-detail-card__body", children: [
          /* @__PURE__ */ jsxs("div", { className: "db-detail-filter-row", children: [
            /* @__PURE__ */ jsx(TextField, { text: "Auto publish product" }),
            /* @__PURE__ */ jsx("span", { className: "db-detail-equa", children: "equa to" }),
            /* @__PURE__ */ jsx(TextField, { text: "No action" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "db-detail-filter-row", children: [
            /* @__PURE__ */ jsx(TextField, { text: "Auto unpublish / archive" }),
            /* @__PURE__ */ jsx("span", { className: "db-detail-equa", children: "equa to" }),
            /* @__PURE__ */ jsx(TextField, { text: "No action" })
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
const route13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dashboard,
  links,
  loader: loader$1
}, Symbol.toStringTag, { value: "Module" }));
const loader = async ({ request }) => {
  try {
    const { admin } = await authenticate.admin(request);
    const response = await admin.graphql(
      `#graphql
      query getOrders {
        orders(first: 50, sortKey: CREATED_AT, reverse: true) {
          edges {
            node {
              id
              name
              createdAt
              displayFulfillmentStatus
              totalPriceSet {
                shopMoney {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }`
    );
    const data = await response.json();
    if (data.errors) {
      console.error("GraphQL Errors:", data.errors);
      throw new Error("GraphQL Error: " + JSON.stringify(data.errors));
    }
    if (!data.data || !data.data.orders) {
      console.error("Invalid GraphQL Data:", data);
      throw new Error("Invalid data received from Shopify");
    }
    const orders = data.data.orders.edges.map((edge) => edge.node);
    const csvRows = [
      ["Order", "Date", "Total", "Currency", "Fulfillment"],
      ...orders.map((order) => {
        var _a2, _b, _c, _d;
        return [
          order.name,
          new Date(order.createdAt).toISOString().split("T")[0],
          ((_b = (_a2 = order.totalPriceSet) == null ? void 0 : _a2.shopMoney) == null ? void 0 : _b.amount) || "0",
          ((_d = (_c = order.totalPriceSet) == null ? void 0 : _c.shopMoney) == null ? void 0 : _d.currencyCode) || "",
          order.displayFulfillmentStatus
        ];
      })
    ];
    const csvString = csvRows.map((row) => row.join(",")).join("\n");
    return new Response(csvString, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="orders-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.csv"`
      }
    });
  } catch (error) {
    if (error instanceof Response) {
      throw error;
    }
    console.error("Export Loader Error:", error);
    return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
const route14 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  loader
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-B6gTbQEM.js", "imports": ["/assets/components-CgUU_mmO.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/root-MHifA_zo.js", "imports": ["/assets/components-CgUU_mmO.js"], "css": [] }, "routes/auth.login": { "id": "routes/auth.login", "parentId": "root", "path": "auth/login", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/route-DhEyWLRB.js", "imports": ["/assets/components-CgUU_mmO.js", "/assets/AppProxyProvider-C7wMFgfJ.js"], "css": [] }, "routes/webhooks": { "id": "routes/webhooks", "parentId": "root", "path": "webhooks", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/webhooks-l0sNRNKZ.js", "imports": [], "css": [] }, "routes/webhooks.app.scopes_update": { "id": "routes/webhooks.app.scopes_update", "parentId": "routes/webhooks", "path": "app/scopes_update", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/webhooks.app.scopes_update-l0sNRNKZ.js", "imports": [], "css": [] }, "routes/webhooks.app.uninstalled": { "id": "routes/webhooks.app.uninstalled", "parentId": "routes/webhooks", "path": "app/uninstalled", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/webhooks.app.uninstalled-l0sNRNKZ.js", "imports": [], "css": [] }, "routes/_index": { "id": "routes/_index", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/_index-C6d-v1ok.js", "imports": [], "css": [] }, "routes/auth.$": { "id": "routes/auth.$", "parentId": "root", "path": "auth/*", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/auth._-l0sNRNKZ.js", "imports": [], "css": [] }, "routes/app": { "id": "routes/app", "parentId": "root", "path": "app", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": true, "module": "/assets/app-B21GtOum.js", "imports": ["/assets/components-CgUU_mmO.js", "/assets/AppProxyProvider-C7wMFgfJ.js"], "css": [] }, "routes/app.notifications": { "id": "routes/app.notifications", "parentId": "routes/app", "path": "notifications", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/app.notifications-D1Dn1AAY.js", "imports": ["/assets/components-CgUU_mmO.js", "/assets/dashboard-Bxw_pVR9.js"], "css": [] }, "routes/app.create-feed": { "id": "routes/app.create-feed", "parentId": "routes/app", "path": "create-feed", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/app.create-feed-BdXhQfXh.js", "imports": ["/assets/components-CgUU_mmO.js", "/assets/dashboard-Bxw_pVR9.js"], "css": [] }, "routes/app.connection": { "id": "routes/app.connection", "parentId": "routes/app", "path": "connection", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/app.connection-CF5w3V_C.js", "imports": ["/assets/components-CgUU_mmO.js"], "css": [] }, "routes/app.account": { "id": "routes/app.account", "parentId": "routes/app", "path": "account", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/app.account-DaCmPui5.js", "imports": ["/assets/components-CgUU_mmO.js", "/assets/dashboard-Bxw_pVR9.js"], "css": [] }, "routes/app.billing": { "id": "routes/app.billing", "parentId": "routes/app", "path": "billing", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/app.billing-CslSCa-5.js", "imports": ["/assets/components-CgUU_mmO.js", "/assets/dashboard-Bxw_pVR9.js"], "css": [] }, "routes/app._index": { "id": "routes/app._index", "parentId": "routes/app", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/app._index-CVP1_iTb.js", "imports": ["/assets/components-CgUU_mmO.js", "/assets/dashboard-Bxw_pVR9.js"], "css": [] }, "routes/app.export": { "id": "routes/app.export", "parentId": "routes/app", "path": "export", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasErrorBoundary": false, "module": "/assets/app.export-l0sNRNKZ.js", "imports": [], "css": [] } }, "url": "/assets/manifest-fc43cd77.js", "version": "fc43cd77" };
const mode = "production";
const assetsBuildDirectory = "build/client";
const basename = "/";
const future = { "v3_fetcherPersist": true, "v3_relativeSplatPath": true, "v3_throwAbortReason": true, "v3_routeConfig": true, "v3_singleFetch": false, "v3_lazyRouteDiscovery": true, "unstable_optimizeDeps": false };
const isSpaMode = false;
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/auth.login": {
    id: "routes/auth.login",
    parentId: "root",
    path: "auth/login",
    index: void 0,
    caseSensitive: void 0,
    module: route1
  },
  "routes/webhooks": {
    id: "routes/webhooks",
    parentId: "root",
    path: "webhooks",
    index: void 0,
    caseSensitive: void 0,
    module: route2
  },
  "routes/webhooks.app.scopes_update": {
    id: "routes/webhooks.app.scopes_update",
    parentId: "routes/webhooks",
    path: "app/scopes_update",
    index: void 0,
    caseSensitive: void 0,
    module: route3
  },
  "routes/webhooks.app.uninstalled": {
    id: "routes/webhooks.app.uninstalled",
    parentId: "routes/webhooks",
    path: "app/uninstalled",
    index: void 0,
    caseSensitive: void 0,
    module: route4
  },
  "routes/_index": {
    id: "routes/_index",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route5
  },
  "routes/auth.$": {
    id: "routes/auth.$",
    parentId: "root",
    path: "auth/*",
    index: void 0,
    caseSensitive: void 0,
    module: route6
  },
  "routes/app": {
    id: "routes/app",
    parentId: "root",
    path: "app",
    index: void 0,
    caseSensitive: void 0,
    module: route7
  },
  "routes/app.notifications": {
    id: "routes/app.notifications",
    parentId: "routes/app",
    path: "notifications",
    index: void 0,
    caseSensitive: void 0,
    module: route8
  },
  "routes/app.create-feed": {
    id: "routes/app.create-feed",
    parentId: "routes/app",
    path: "create-feed",
    index: void 0,
    caseSensitive: void 0,
    module: route9
  },
  "routes/app.connection": {
    id: "routes/app.connection",
    parentId: "routes/app",
    path: "connection",
    index: void 0,
    caseSensitive: void 0,
    module: route10
  },
  "routes/app.account": {
    id: "routes/app.account",
    parentId: "routes/app",
    path: "account",
    index: void 0,
    caseSensitive: void 0,
    module: route11
  },
  "routes/app.billing": {
    id: "routes/app.billing",
    parentId: "routes/app",
    path: "billing",
    index: void 0,
    caseSensitive: void 0,
    module: route12
  },
  "routes/app._index": {
    id: "routes/app._index",
    parentId: "routes/app",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route13
  },
  "routes/app.export": {
    id: "routes/app.export",
    parentId: "routes/app",
    path: "export",
    index: void 0,
    caseSensitive: void 0,
    module: route14
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  mode,
  publicPath,
  routes
};
