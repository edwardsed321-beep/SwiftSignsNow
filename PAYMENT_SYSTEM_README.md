# Payment System Documentation

## Overview

A comprehensive payment system has been added to your Swift Signs Graphics website. This system supports multiple payment methods (Square, PayPal, Venmo, and Cash App) and provides a seamless experience for customers to pay invoices and deposits.

## What Was Added

### New Pages

1. **`/pay` - Payment Page**
   - Optional customer information form
   - Four payment method options with prominent cards
   - Important notice about including invoice numbers
   - Payment notes section
   - Support contact information

2. **`/thank-you-payment` - Confirmation Page**
   - Success message
   - Next steps information
   - Quick actions (back to home, upload artwork, contact us)

### Navigation Updates

- Added "Pay Invoice" link to main header navigation
- Added "Pay Invoice" to mobile menu
- Added payment strip in footer with quick access

### Components

1. **`PayInvoiceCTA` Component**
   - Reusable call-to-action block
   - Added to Home, Quote, and Contact pages
   - Encourages invoice payment with clear messaging

### Configuration

**`src/data/paymentConfig.ts`**
```typescript
export const paymentConfig = {
  square: 'INSERT_SQUARE_PAYMENT_LINK',
  paypal: 'INSERT_PAYPAL_LINK',
  venmo: 'INSERT_VENMO_LINK',
  cashapp: 'INSERT_CASHAPP_LINK',
  venmoHandle: '@INSERT_HANDLE',
  cashappTag: '$INSERT_TAG',
  phone: 'INSERT_PHONE',
  email: 'INSERT_EMAIL'
};
```

## Setup Instructions

### 1. Update Payment Configuration

Edit `src/data/paymentConfig.ts` with your actual payment information:

```typescript
export const paymentConfig = {
  square: 'https://square.link/u/YOUR_LINK',
  paypal: 'https://paypal.me/YourBusinessName',
  venmo: 'https://venmo.com/u/YourBusinessName',
  cashapp: 'https://cash.app/$YourBusinessTag',
  venmoHandle: '@YourBusinessName',
  cashappTag: '$YourBusinessTag',
  phone: '(555) 123-4567',
  email: 'info@fastlanegraphics.com'
};
```

### 2. Get Your Payment Links

#### Square
1. Log in to your Square account
2. Go to Invoices or Online Checkout
3. Create a payment link
4. Copy the link

#### PayPal
1. Create a PayPal.Me link at paypal.me
2. Your link will be: `https://paypal.me/YourBusinessName`

#### Venmo
1. Open Venmo app
2. Go to your profile
3. Share your Venmo username (e.g., @YourBusiness)
4. Payment link: `https://venmo.com/u/YourBusinessName`

#### Cash App
1. Open Cash App
2. Your cashtag is shown on your profile (e.g., $YourBusiness)
3. Payment link: `https://cash.app/$YourBusinessTag`

### 3. Test the System

1. Navigate to `/pay` on your site
2. Fill out the form
3. Click each payment method to ensure links work
4. Verify the thank you page appears correctly

## Features

### Payment Page Features

- **Optional Information Form**: Customers can provide invoice number, business name, project type, and amount
- **Four Payment Methods**: Square (recommended), PayPal, Venmo, and Cash App
- **Visual Hierarchy**: Square is marked as "Recommended"
- **Mobile Responsive**: Works perfectly on all devices
- **Important Notice**: Prominent reminder to include invoice number
- **Support Section**: Easy access to phone, email, and upload artwork

### User Experience

- Clean, modern design matching your existing brand
- Hover effects and animations for engaging interaction
- Clear call-to-action buttons
- Helpful microcopy and instructions
- Smooth scroll animations

### SEO & Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- ARIA labels where needed
- Keyboard navigation support

## File Structure

```
src/
├── pages/
│   ├── Pay.tsx                    # Main payment page
│   └── ThankYouPayment.tsx        # Confirmation page
├── components/
│   ├── PayInvoiceCTA.tsx          # Reusable CTA component
│   ├── Header.tsx                 # Updated with Pay link
│   └── Footer.tsx                 # Updated with payment strip
├── data/
│   └── paymentConfig.ts           # Payment configuration
└── App.tsx                        # Updated with new routes
```

## Email Template

See `PAYMENT_EMAIL_TEMPLATE.md` for the invoice email template you can use when sending invoices to customers.

## Customization

### Change Payment Methods

To add or remove payment methods, edit the `paymentMethods` array in `src/pages/Pay.tsx`.

### Modify CTA Appearance

Edit `src/components/PayInvoiceCTA.tsx` to change the call-to-action design.

### Update Colors

The payment system uses your existing color scheme:
- Primary: Red (#DC2626) to Orange (#F97316) gradient
- Accent: Various blue/green tones for different payment methods
- Background: Slate tones

## Support

If customers have questions about payment:
- Phone/Text: [Your Phone Number]
- Email: [Your Email]
- Online: `/contact` page

## Next Steps

1. Update `paymentConfig.ts` with real payment links
2. Test all payment links
3. Add invoice numbers to your invoicing system
4. Send test invoice emails using the template
5. Monitor payments and match them with invoices
