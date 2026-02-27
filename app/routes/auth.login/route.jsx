
// import { login } from "../../shopify.server";
import { Form, useActionData, useLoaderData } from "@remix-run/react";
import { AppProvider } from "@shopify/shopify-app-remix/react";
import { Card, Page, Text, TextField, Button, BlockStack } from "@shopify/polaris";

export const loader = async ({ request }) => {
  // return await login(request);
  return null;
};

export const action = async ({ request }) => {
  // return await login(request);
  return null;
};

export default function Auth() {
  return <div>Auth</div>;
}
