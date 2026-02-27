
import { useEffect } from "react";
import { Link, Outlet, useLoaderData, useRouteError } from "@remix-run/react";
// import { boundary } from "@shopify/shopify-app-remix/server";
import { AppProvider } from "@shopify/shopify-app-remix/react";
import { NavMenu } from "@shopify/app-bridge-react";
import polarisStyles from "@shopify/polaris/build/esm/styles.css?url";
import { authenticate } from "../shopify.server";

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export const loader = async ({ request }) => {
  console.log("--> Loading App Route");
  console.log("--> API KEY from env:", process.env.SHOPIFY_API_KEY);

  const { session } = await authenticate.admin(request); // Protect route and get session

  return {
    apiKey: process.env.SHOPIFY_API_KEY || "",
    crispWebsiteId: "516db970-6e4b-40e9-add0-8a157b1da0cd",
    shop: session?.shop || "",
  };
};

export default function App() {
  const { apiKey, crispWebsiteId, shop } = useLoaderData();

  useEffect(() => {
    if (crispWebsiteId) {
      window.$crisp = [];
      window.CRISP_WEBSITE_ID = crispWebsiteId;

      if (shop) {
        window.$crisp.push(["set", "user:nickname", [shop]]);
      }

      (function () {
        var d = document;
        var s = d.createElement("script");
        s.src = "https://client.crisp.chat/l.js";
        s.async = 1;
        d.getElementsByTagName("head")[0].appendChild(s);
      })();

      // Sử dụng Crisp JS API để hiển thị tin nhắn chào mừng miễn phí
      setTimeout(() => {
        const hasSeenGreeting = localStorage.getItem("crisp_welcome_shown");
        if (!hasSeenGreeting) {
          window.$crisp.push([
            "do",
            "message:show",
            [
              "text",
              "Hi! Thanks for downloading Vibita. We're so glad to have you! If you need any help or have questions while using the app, just send us a message. We’re always here for you."
            ]
          ]);
          localStorage.setItem("crisp_welcome_shown", "true");
        }
      }, 5000); // 5000ms = Đợi 5 giây rồi mới bật tin nhắn
    }
  }, [crispWebsiteId, shop]);

  return (
    <AppProvider isEmbeddedApp apiKey={apiKey}>
      <NavMenu>
        <Link to="/app" rel="home">
          Dashboard
        </Link>
        <Link to="/app/notifications">
          Notification
        </Link>
        <Link to="/app/account">
          Manage account
        </Link>
        <Link to="/app/billing">
          Billing
        </Link>

      </NavMenu>
      <Outlet />
    </AppProvider>
  );
}

// Shopify needs Remix to catch some thrown responses, so that their headers are included in the response.
export function ErrorBoundary() {
  // return boundary.error(useRouteError());
  return <div>Error</div>;
}

export const headers = (headersArgs) => {
  // return boundary.headers(headersArgs);
  return {};
};
