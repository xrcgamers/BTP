import PageMeta from "../components/layout/PageMeta";
import DonationForm from "../components/donate/DonationForm";
import DonationReturnStatus from "../components/donate/DonationReturnStatus";
import "../styles/internal-pages.css";

export default function DonatePage() {
  return (
    <main className="internal-page donate-page-v2">
      <PageMeta title="Donate" description="Support Behind The Pulpit Ministry through secure giving." />

      <DonationReturnStatus />

      <header className="internal-hero donate-internal-hero">
        <p>SUPPORT / BTP</p>
        <h1>GIVE WITH<br /><em>CLARITY.</em></h1>
        <div className="internal-hero-note">
          <span>SECURE GIVING</span>
          <p>Your support helps BTP continue developing ministry environments centered on restoration, discipleship, fellowship, growth and purpose.</p>
        </div>
      </header>

      <section className="donate-functional">
        <div className="donate-functional-copy">
          <p>01 / CHOOSE YOUR AMOUNT</p>
          <h2>YOU DECIDE<br />WHAT TO GIVE.</h2>
          <p>BTP does not use predefined donation amounts. Enter the amount you wish to give and select the available currency.</p>
          <div className="donate-trust">
            <span>NO CARD OR MOBILE MONEY CREDENTIALS ARE STORED BY THIS WEBSITE.</span>
            <span>PAYMENT METHODS WILL ONLY APPEAR THROUGH THE ENABLED SECURE CHECKOUT.</span>
          </div>
        </div>
        <div className="donate-form-shell">
          <DonationForm />
        </div>
      </section>
    </main>
  );
}
