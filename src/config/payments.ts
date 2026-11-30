export type DonationCurrency = "UGX" | "USD";

export const payments = {
  provider: "pesapal",
  currencies: [
    { code: "UGX", label: "Uganda Shilling", minimum: 1000, step: 1000 },
    { code: "USD", label: "US Dollar", minimum: 1, step: 1 },
  ] as const,
  paymentMethodsMessage: "Available payment methods will be displayed securely at checkout.",
} as const;

export function getCurrencyConfig(currency: DonationCurrency) {
  return payments.currencies.find((item) => item.code === currency)!;
}
