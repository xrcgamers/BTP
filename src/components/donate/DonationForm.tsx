import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { getCurrencyConfig, payments, type DonationCurrency } from "../../config/payments";
import { createDonationCheckout } from "../../lib/donations";
import "../../styles/donation-payment.css";
import "../../styles/donation-dark-mode-fix.css";
export default function DonationForm() {
  const [currency, setCurrency] = useState<DonationCurrency>("UGX");
  const [amount, setAmount] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const config = useMemo(() => getCurrencyConfig(currency), [currency]);
  const numericAmount = Number(amount);
  const validAmount = Number.isFinite(numericAmount) && numericAmount >= config.minimum;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setNotice("");
    if (!validAmount) { setNotice(`Enter an amount of at least ${currency} ${config.minimum.toLocaleString()}.`); return; }
    if (!firstName.trim() || !lastName.trim() || !email.trim()) { setNotice("Enter your name and email to continue securely."); return; }
    try {
      setSubmitting(true);
      const checkout = await createDonationCheckout({ amount: numericAmount, currency, firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim(), phone: phone.trim() || undefined });
      window.location.assign(checkout.redirectUrl);
    } catch (error) {
      setSubmitting(false);
      setNotice(error instanceof Error ? error.message : "Secure checkout is temporarily unavailable. Please try again.");
    }
  }

  return <form className="donation-form donation-form--pesapal" onSubmit={handleSubmit}>
    <div className="donation-field">
      <label htmlFor="donation-amount">Donation amount</label>
      <div className="donation-amount-row">
        <div className="donation-currency" aria-label="Donation currency">
          {payments.currencies.map(option => <button type="button" className={currency === option.code ? "is-active" : ""} key={option.code}
            onClick={() => { setCurrency(option.code); setNotice(""); }} aria-pressed={currency === option.code} title={option.label}>{option.code}</button>)}
        </div>
        <div className="donation-amount-input"><span>{currency}</span><input id="donation-amount" inputMode="decimal" min={config.minimum} step={config.step}
          type="number" value={amount} onChange={e => { setAmount(e.target.value); setNotice(""); }} placeholder="Enter amount" required /></div>
      </div>
      <p className="donation-currency-note">{config.label} · Minimum {currency} {config.minimum.toLocaleString()}</p>
    </div>

    <fieldset className="donation-details"><legend>Your details</legend>
      <div className="donation-name-grid">
        <div className="donation-field"><label htmlFor="donor-first-name">First name</label><input id="donor-first-name" autoComplete="given-name" value={firstName} onChange={e=>setFirstName(e.target.value)} required /></div>
        <div className="donation-field"><label htmlFor="donor-last-name">Last name</label><input id="donor-last-name" autoComplete="family-name" value={lastName} onChange={e=>setLastName(e.target.value)} required /></div>
      </div>
      <div className="donation-field"><label htmlFor="donor-email">Email</label><input id="donor-email" type="email" inputMode="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
      <div className="donation-field"><label htmlFor="donor-phone">Phone <span>(optional)</span></label><input id="donor-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+256..." /></div>
    </fieldset>

    <div className="donation-methods"><p>PAY SECURELY WITH AVAILABLE PAYMENT METHODS</p><span>Continue to secure checkout to view the payment methods available for your transaction, including supported Mobile Money, debit/credit cards and other enabled payment options.</span></div>
    <div className="donation-trust"><LockKeyhole size={16} aria-hidden="true" /><p>Payment details are entered only on the secure payment provider&apos;s checkout. BTP does not ask for or store card credentials or Mobile Money PINs on this website.</p></div>
    <button className="donation-submit" type="submit" disabled={submitting} aria-busy={submitting}>{submitting ? "Opening secure checkout…" : "Continue securely"}{!submitting && <ArrowUpRight size={18} aria-hidden="true" />}</button>
    {notice && <p className="donation-notice" role="status" aria-live="polite">{notice}</p>}
    <p className="donation-provider-note">{payments.paymentMethodsMessage} BTP only presents methods actually enabled by the payment provider for the transaction.</p>
  </form>;
}
