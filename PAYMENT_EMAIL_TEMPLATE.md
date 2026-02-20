# Invoice Email Template

## Subject Line
Your Swift Signs Graphics Invoice & Payment Options

## Email Body

Hi [Customer Name],

Your invoice for **[Project Name]** is ready.

To begin production, please submit your deposit or full payment using one of the secure options below.

**(Please include your Invoice # in the payment notes.)**

### Payment Options

**Square (Card / Apple Pay / Google Pay)**
[INSERT_SQUARE_PAYMENT_LINK]

**PayPal**
[INSERT_PAYPAL_LINK]

**Venmo (@[INSERT_HANDLE])**
[INSERT_VENMO_LINK]

**Cash App ($[INSERT_TAG])**
[INSERT_CASHAPP_LINK]

### Important Notes

- Deposits secure your place in the print queue.
- Production begins after payment + proof approval (if applicable).
- Rush orders require full payment.

**Questions?** Reply to this email or call/text [PHONE].

---

**Swift Signs Graphics**
High-Impact Signs. Done Fast.

---

## Configuration

All payment links and contact information can be updated in:
`src/data/paymentConfig.ts`

Current placeholders:
- `INSERT_SQUARE_PAYMENT_LINK` - Your Square payment link
- `INSERT_PAYPAL_LINK` - Your PayPal.Me link or payment link
- `INSERT_VENMO_LINK` - Your Venmo payment link
- `INSERT_CASHAPP_LINK` - Your Cash App payment link
- `INSERT_HANDLE` - Your Venmo handle (e.g., @YourBusiness)
- `INSERT_TAG` - Your Cash App cashtag (e.g., $YourBusiness)
- `INSERT_PHONE` - Your business phone number
- `INSERT_EMAIL` - Your business email address
