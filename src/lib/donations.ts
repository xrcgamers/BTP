export type DonationCurrency = "UGX" | "USD";

export type DonationCheckout = {
  amount: number;
  currency: DonationCurrency;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
};

const configuredApi = import.meta.env.VITE_PAYMENT_API_URL?.trim();
const API = configuredApi || (import.meta.env.DEV ? "http://localhost:8787" : "");

function requirePaymentApi() {
  if (!API) {
    throw new Error(
      "Secure donations are not configured for this deployment yet."
    );
  }
  return API.replace(/\/$/, "");
}

export async function createDonationCheckout(input: DonationCheckout) {
  const api = requirePaymentApi();
  const response = await fetch(`${api}/api/donations/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to start secure checkout.");
  }
  if (!data.redirectUrl) {
    throw new Error("No checkout URL returned.");
  }

  return data as {
    reference: string;
    orderTrackingId: string;
    redirectUrl: string;
  };
}

export async function getDonationStatus(orderTrackingId: string) {
  const api = requirePaymentApi();
  const response = await fetch(
    `${api}/api/donations/status?orderTrackingId=${encodeURIComponent(orderTrackingId)}`
  );
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to verify donation.");
  }
  return data;
}
