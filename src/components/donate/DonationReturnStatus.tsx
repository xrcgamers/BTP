import { CheckCircle2, CircleAlert, LoaderCircle, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { getDonationStatus } from "../../lib/donations";
import "../../styles/donation-return-status.css";

type ViewState = "idle" | "verifying" | "completed" | "pending" | "failed";

function classifyPayment(data: any): ViewState {
  const description = String(data?.payment_status_description ?? "").toUpperCase();
  const code = Number(data?.status_code);

  if (description === "COMPLETED" || code === 1) return "completed";
  if (description === "FAILED" || description === "INVALID" || code === 2) return "failed";
  return "pending";
}

export default function DonationReturnStatus() {
  const [state, setState] = useState<ViewState>("idle");
  const [message, setMessage] = useState("");
  const [trackingId, setTrackingId] = useState("");

  async function verify(id: string) {
    setState("verifying");
    setMessage("");

    try {
      const result = await getDonationStatus(id);
      const next = classifyPayment(result);
      setState(next);

      if (next === "completed") {
        setMessage("Your donation has been verified successfully. Thank you for supporting Behind The Pulpit Ministry.");
      } else if (next === "failed") {
        setMessage("The payment was not completed. No successful donation has been confirmed by BTP.");
      } else {
        setMessage("Your payment has not yet been confirmed. Some payment methods can take a little time to update.");
      }
    } catch (error) {
      setState("pending");
      setMessage(
        error instanceof Error
          ? `We could not verify the payment yet: ${error.message}`
          : "We could not verify the payment yet. Please try again.",
      );
    }
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id =
      params.get("OrderTrackingId") ||
      params.get("orderTrackingId") ||
      params.get("order_tracking_id");

    const returnedFromPayment =
      params.get("payment") === "return" || Boolean(id);

    if (!returnedFromPayment) return;

    if (!id) {
      setState("pending");
      setMessage("You returned from secure checkout, but no transaction reference was provided. No successful donation has been assumed.");
      return;
    }

    setTrackingId(id);
    void verify(id);
  }, []);

  if (state === "idle") return null;

  const icon =
    state === "verifying" ? <LoaderCircle className="donation-status-spinner" aria-hidden="true" /> :
    state === "completed" ? <CheckCircle2 aria-hidden="true" /> :
    <CircleAlert aria-hidden="true" />;

  const title =
    state === "verifying" ? "VERIFYING PAYMENT" :
    state === "completed" ? "DONATION VERIFIED" :
    state === "failed" ? "PAYMENT NOT COMPLETED" :
    "PAYMENT PENDING";

  return (
    <section className={`donation-return-status is-${state}`} aria-live="polite">
      <div className="donation-return-status__icon">{icon}</div>
      <div className="donation-return-status__copy">
        <p>SECURE PAYMENT / STATUS</p>
        <h2>{title}</h2>
        <span>{state === "verifying" ? "Please wait while BTP securely checks the transaction with the payment provider." : message}</span>

        {(state === "pending" || state === "failed") && trackingId && (
          <button type="button" onClick={() => void verify(trackingId)}>
            <RotateCcw size={15} aria-hidden="true" />
            Check again
          </button>
        )}
      </div>
    </section>
  );
}
