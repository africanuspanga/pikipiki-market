# PikiPiki Market Android

Expo SDK 58 / React Native app with a native navigation shell around the live HTTPS storefront. This is a WebView-based app, not a separate native implementation of the catalog. It requires internet access; the installed release APK does not require Expo Go or a development server.

Customers browse motorcycles and spare parts without an account, filter by price/status, switch between English and Kiswahili, and contact the shop. The Admin tab opens the existing server-protected administration area. Only existing authorized admins can sign in. Catalog editing, multi-photo uploads and stock management use the same website and database. Excel exports open Android's share/save sheet.

## Run in Expo Go

```sh
cd mobile
npm ci
npx expo start
```

Scan the QR code with an Expo Go version supporting SDK 58. The phone needs internet access to the live website. Nothing needs to be copied from the website's `.env.local`.

## Configuration and secrets

`EXPO_PUBLIC_SITE_URL` is the only app environment setting. It defaults to `https://www.pikipikimarket.com` and must use HTTPS. The existing Supabase configuration, admin role checks and server secrets stay in the deployed website. Never put Supabase service-role keys, database passwords, access tokens or admin passwords into the APK or any `EXPO_PUBLIC_*` variable.

EAS project: `@driftmark/pikipiki-market`. Android application ID: `com.pikipikimarket.app`. The APK is built locally only. Its signing key and password are kept in the git-ignored `mobile/.signing/` directory. Back up that directory securely: future updates must use the same signing key. No source upload to EAS is required.

```sh
npm run typecheck
npm run lint
node --experimental-strip-types --test tests/navigation.test.mjs
npx expo-doctor@latest
npm run build:apk
```

Set `JAVA_HOME` to JDK 21 and `ANDROID_HOME` to your Android SDK, then run `npm run build:apk`. The build downloads normal public Gradle/Android dependencies but does not upload source. It writes the signed standalone APK to `artifacts/pikipiki-market-1.0.0.apk` at the repository root. EAS profiles are retained as optional configuration only; the current workflow is local-only. Building an APK does not publish the app to Google Play.

## Device acceptance checks

- Open Home, Bikes and Spares; switch language and filter prices.
- Open a product and use Android Back; verify native tab navigation returns to the catalog.
- Open WhatsApp and telephone links.
- Turn off internet, load a page and retry after reconnecting.
- Sign in with an existing admin account; upload/select five spare photos, save, and verify the gallery.
- Export inquiries and choose a save/share destination; sign out and confirm admin pages require login.

The authenticated mutation checks require an authorized admin session; no test admin account is embedded or created by the app.
