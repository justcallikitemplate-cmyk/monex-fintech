export type Transaction = {
  id: string;
  name: string;
  subtitle: string;
  amount: number;
  secondary?: string;
  avatar?: string;
  monogram?: string;
  monogramColor?: string;
  date?: string;
};

export type CryptoAsset = {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  amount: number;
  value: number;
  color: string;
};

export type Contact = {
  id: string;
  name: string;
  avatar?: string;
  monogram: string;
  monogramColor: string;
};

export const INITIAL_BALANCE = 6324.49;

export const TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    name: "Bolt Food",
    subtitle: "Food & Dining",
    amount: -26.81,
    secondary: "-26,81 $",
    monogram: "B",
    monogramColor: "#2FD07F",
  },
  {
    id: "2",
    name: "Uber",
    subtitle: "Transport",
    amount: -12.4,
    secondary: "-12,40 $",
    monogram: "U",
    monogramColor: "#000000",
  },
  {
    id: "3",
    name: "Marie",
    subtitle: "Transfer",
    amount: 150.0,
    secondary: "+150,00 $",
    monogram: "M",
    monogramColor: "#627EEA",
  },
  {
    id: "4",
    name: "Spotify",
    subtitle: "Subscription",
    amount: -9.99,
    secondary: "-9,99 $",
    monogram: "S",
    monogramColor: "#1DB954",
  },
  {
    id: "5",
    name: "Amazon",
    subtitle: "Shopping",
    amount: -48.3,
    secondary: "-48,30 $",
    monogram: "A",
    monogramColor: "#FF9900",
  },
];

export const CRYPTO_ASSETS: CryptoAsset[] = [
  {
    id: "btc",
    symbol: "BTC",
    name: "Bitcoin",
    price: 82567.6,
    change24h: 2.34,
    amount: 0.042,
    value: 3467.84,
    color: "#F7931A",
  },
  {
    id: "eth",
    symbol: "ETH",
    name: "Ethereum",
    price: 3124.5,
    change24h: -1.12,
    amount: 0.85,
    value: 2655.82,
    color: "#627EEA",
  },
  {
    id: "sol",
    symbol: "SOL",
    name: "Solana",
    price: 178.4,
    change24h: 4.56,
    amount: 12.3,
    value: 2194.32,
    color: "#9945FF",
  },
];

export const CONTACTS: Contact[] = [
  { id: "1", name: "Marie", monogram: "M", monogramColor: "#C6F51F" },
  { id: "2", name: "Alex", monogram: "A", monogramColor: "#627EEA" },
  { id: "3", name: "Sam", monogram: "S", monogramColor: "#FF4D8D" },
  { id: "4", name: "Jordan", monogram: "J", monogramColor: "#F7931A" },
];

export const QUICK_AMOUNTS = [50, 100, 250, 500];

export const ANALYTICS_DATA = {
  monthly: [4200, 3800, 5100, 4600, 5800, 5200, 6100, 5700, 6400, 5900, 6800, 6324],
  weekly: [820, 940, 780, 1100, 950, 1200, 1050],
  daily: [120, 95, 180, 140, 210, 160, 190],
  labels: {
    monthly: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    weekly: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    daily: ["9am", "11am", "1pm", "3pm", "5pm", "7pm", "9pm"],
  },
};
