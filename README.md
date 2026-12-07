# Marking Money 💰 — Starter App

A React Native / Expo starter for a worldwide jobs and services marketplace.

## Included in this starter
- Green, white and green Nigerian-flag inspired branding
- Demo login/sign-up screen and logout
- Job and opportunity listings
- Post a job or advertise a personal service
- Chat UI preview
- Account/profile placeholder
- Android-ready Expo project structure

## Run it
Install Node.js and Expo tooling on a computer, or use Termux with a compatible Node.js installation:

```bash
npm install
npx expo start
```

Install **Expo Go** on an Android phone and scan the QR code. For an Android APK, use Expo Application Services (EAS):

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

The APK build needs an Expo account and internet access.

## Important: this is a starter, not a finished production marketplace
The app currently uses demo/local state. It does NOT yet provide real accounts, online job publishing, real-time WhatsApp-style messaging, cross-border payments, push notifications, or Play Store deployment. Those require a backend, security rules, provider accounts, testing and legal/compliance review.

## Recommended production architecture
- Mobile app: Expo React Native
- Backend: Supabase (PostgreSQL, Auth, Storage, Realtime, Edge Functions)
- Authentication: email/phone OTP, secure password handling, optional company verification
- Chat: private Supabase Realtime channels; never expose private messages publicly
- Payments: licensed payment providers such as Paystack/Flutterwave for supported markets, and an international payout provider after country and currency coverage is confirmed
- Notifications: Expo push notifications
- Admin: report handling, job moderation, fraud controls and dispute resolution

## Features to build next
1. Supabase Auth, user profiles and employer/company accounts
2. Job creation, search, applications and application tracking
3. Private chat, attachments and message delivery status
4. Escrow or milestone payments only after a compliant provider is selected
5. Currency conversion and cross-border payout flow
6. Push notifications for new jobs, messages and app updates
7. Admin moderation, reporting, refunds and dispute resolution
8. Revenue dashboard and transparent fees

## Revenue model
Possible income: promoted job posts, employer subscriptions, clearly disclosed service/payment commissions, and optional advertising. Do not charge workers hidden fees. Essential safety/emergency information should remain accessible.

**Internet-data note:** an app cannot legitimately earn money merely because a user spends mobile data. Monetize through disclosed services such as subscriptions, promoted listings or ads; do not collect or resell users' browsing traffic or personal data.

## Play Store updates
When the app is published, release updates through Google Play Console (or a configured Expo Updates workflow). The Play Store does not automatically publish every code change: each release must be built, tested and submitted according to Google's rules.
