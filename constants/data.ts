import { icons } from "./icons";

export const tabs: AppTab[] = [
  { name: "index", title: "Dashboard", icon: icons.dashboard },
  { name: "ledger", title: "Ledger", icon: icons.ledger },
  { name: "scan", title: "Scan", icon: icons.scanLine },
  { name: "alert", title: "Alert", icon: icons.alert },
  { name: "warehouse", title: "Warehouse", icon: icons.setting },
];

export const indexCard: IndexCard[] = [
  {
    id: "total-sku-content",
    title: "TOTAL SKU CONTENT",
    value: 128,
    subTitle: "+2.4% From Last Month",
    iconTint: "#00d9ff",
    icon: icons.trending_up,
    color: ["#1a1e37", "#1a1e37", "#1a1e37"],
    start: { x: 1, y: 1 },
    end: { x: 1, y: 1 },
  },
  {
    id: "low-stock-alerts",
    title: "LOW STOCK ALERTS",
    value: 12,
    subTitle: "CRITICAL REORDER REQUIRED",
    iconTint: "#ffb4ab",
    icon: icons.triangle_alert,
    color: ["#141B34", "#241A3D", "#3A1A2E"],
    start: { x: 1, y: 1 },
    end: { x: 0, y: 0.8 },
  },
  {
    id: "incoming-shipments",
    title: "INCOMING SHIPMENTS",
    value: 8,
    subTitle: "EXPECTED IN 5 DAYS",
    iconTint: "#ebb2ff",
    icon: icons.clock,
    color: ["#1a1e37", "#1a1e37", "#1a1e37"],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
];

export const Categories: Category[] = [
  {
    id: "condiments_sauces",
    name: "Condiments & Sauces",
    color: "#FF8A65",
    icon: icons.condiments,
    stock: 50,
  },
  {
    id: "snacks_sweets",
    name: "Snacks & Sweets",
    color: "#F06292",
    icon: icons.snacks,
    stock: 50,
  },
  {
    id: "canned_food",
    name: "Canned Food",
    color: "#4DB6AC",
    icon: icons.can,
    stock: 50,
  },
];

export const initialProduct: ProductItem[] = [
  {
    id: "1",
    name: "Milk",
    price: 45,
    stock: 20,
    retail_price: 55,
    surcharge: "5",
    expected_profit: 10,
  },
  {
    id: "2",
    name: "Bread",
    price: 30,
    stock: 15,
    retail_price: 40,
    surcharge: "5",
    expected_profit: 10,
  },
  {
    id: "3",
    name: "Eggs",
    price: 120,
    stock: 50,
    retail_price: 140,
    surcharge: "5",
    expected_profit: 20,
  },
];
// export const HOME_USER = {
//     name: "Adrian | JS Mastery",
// };

// export const HOME_BALANCE = {
//     amount: 2489.48,
//     nextRenewalDate: "2026-03-18T09:00:00.000Z",
// };

// export const UPCOMING_SUBSCRIPTIONS: UpcomingSubscription[] = [
//     {
//         id: "spotify",
//         icon: icons.spotify,
//         name: "Spotify",
//         price: 5.99,
//         currency: "USD",
//         daysLeft: 2,
//     },
//     {
//         id: "notion",
//         icon: icons.notion,
//         name: "Notion",
//         price: 12.0,
//         currency: "USD",
//         daysLeft: 4,
//     },
//     {
//         id: "figma",
//         icon: icons.figma,
//         name: "Figma",
//         price: 15.0,
//         currency: "USD",
//         daysLeft: 6,
//     },
// ];

// export const HOME_SUBSCRIPTIONS: Subscription[] = [
//     {
//         id: "adobe-creative-cloud",
//         icon: icons.adobe,
//         name: "Adobe Creative Cloud",
//         plan: "Teams Plan",
//         category: "Design",
//         paymentMethod: "Visa ending in 8530",
//         status: "active",
//         startDate: "2025-03-20T10:00:00.000Z",
//         price: 77.49,
//         currency: "USD",
//         billing: "Monthly",
//         renewalDate: "2026-03-20T10:00:00.000Z",
//         color: "#f5c542",
//     },
//     {
//         id: "github-pro",
//         icon: icons.github,
//         name: "GitHub Pro",
//         plan: "Developer",
//         category: "Developer Tools",
//         paymentMethod: "Mastercard ending in 2408",
//         status: "active",
//         startDate: "2024-11-24T10:00:00.000Z",
//         price: 9.99,
//         currency: "USD",
//         billing: "Monthly",
//         renewalDate: "2026-03-24T10:00:00.000Z",
//         color: "#e8def8",
//     },
//     {
//         id: "claude-pro",
//         icon: icons.claude,
//         name: "Claude Pro",
//         plan: "Pro Plan",
//         category: "AI Tools",
//         paymentMethod: "Amex ending in 1010",
//         status: "paused",
//         startDate: "2025-06-27T10:00:00.000Z",
//         price: 20.0,
//         currency: "USD",
//         billing: "Monthly",
//         renewalDate: "2026-03-27T10:00:00.000Z",
//         color: "#b8d4e3",
//     },
//     {
//         id: "canva-pro",
//         icon: icons.canva,
//         name: "Canva Pro",
//         plan: "Yearly Access",
//         category: "Design",
//         paymentMethod: "Visa ending in 7784",
//         status: "cancelled",
//         startDate: "2024-04-02T10:00:00.000Z",
//         price: 119.99,
//         currency: "USD",
//         billing: "Yearly",
//         renewalDate: "2026-04-02T10:00:00.000Z",
//         color: "#b8e8d0",
//     },
// ];
