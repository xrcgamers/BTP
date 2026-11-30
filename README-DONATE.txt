BTP DONATE V1

TARGET:
C:\Users\KAWEESA\Desktop\BTP\

MERGE:
1. Extract.
2. Merge src into the existing BTP project.
3. Replace matching files.
4. Run:
   npm run dev

ADDS:
- src/config/payments.ts
- src/components/donate/DonationForm.tsx
- src/components/home/DonateSection.tsx
- full src/pages/DonatePage.tsx
- src/styles/donate.css
- homepage integration

CURRENT DONATION UX:
- donor chooses their own amount
- UGX or USD
- no predefined donation tiers
- Continue Securely button
- live checkout deliberately DISABLED
- no fake payment success
- no payment secrets in React
- no card/Mobile Money PIN collection on the BTP site
- no decorative payment-method logos

IMPORTANT PRODUCTION ARCHITECTURE:
Pesapal API 3.0 authentication requires merchant consumer_key + consumer_secret.
Those credentials must be kept server-side.

Production payment flow:
Browser
  -> BTP server-side payment endpoint
  -> Pesapal API 3.0 authentication
  -> SubmitOrderRequest
  <- redirect_url
Browser
  -> Pesapal hosted checkout
  -> callback to BTP
Pesapal
  -> BTP public IPN endpoint
BTP server
  -> GetTransactionStatus
  -> confirm actual payment status

The callback/IPN alone must NOT be treated as payment confirmation.
The server must query GetTransactionStatus.

Before live deployment:
- create/approve BTP Pesapal merchant account
- confirm merchant-enabled currencies/payment methods
- obtain sandbox credentials first
- deploy server-side payment component
- register public IPN URL
- configure callback/cancellation URLs
- test successful, failed, cancelled and interrupted transactions
- then set liveCheckoutEnabled only after the endpoint is functional

HOMEPAGE:
01 Hero
02 Transformation
03 Who We Are
04 Five Foundations
05 Programs
06 Moments
07 Events
08 Stories
09 Get Involved
10 Donate
