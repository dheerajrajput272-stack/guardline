# 🚨 GuardLine India - Emergency Response Application

GuardLine is an offline-first, high-contrast, high-stress emergency response application tailored for the Indian context. It integrates directly with India's national emergency responder system (**112 ERSS**), supports bilingual operations (English & Hindi), offers offline first-aid guides, and processes real-time regional weather notifications with battery-optimized triggers.

---

## 📱 Interactive Screenshots

### 1. Home Screen (Emergency SOS & Weather Monitor)
*   Features a panic-proof **SOS button** with slide-to-trigger (anti-accident) gesture.
*   Bilingual localization toggles between English and Hindi (हिन्दी) on the fly.
*   Shows current location GPS coordinates and monitors alerts within a 50km radius.

![GuardLine Home Screen](./docs/images/guardline_home.png)

### 2. Safety Screen (Offline First-Aid Guide)
*   Offline-accessible lookup for critical interventions like CPR, snakebites, and heatstroke.
*   Includes customizable text sizing (Normal, Large, Oversized) to ensure visibility in low-light or high-panic situations.

![GuardLine Safety Guides](./docs/images/guardline_safety.png)

---

## ⚙️ How It Works (Emergency Workflow)

The diagram below details how GuardLine handles emergency triggers, coordinates location services, sends SMS notifications to emergency contacts, and dials local authorities.

```mermaid
sequenceDiagram
    autonumber
    actor User as User (Crisis State)
    participant App as GuardLine App (Client)
    participant LocalStorage as Secure Device Storage
    participant GPS as Geolocation Services (GPS)
    participant SMS as SMS Dispatch Gateway
    participant Telephony as ERSS 112 Voice Dialer
    
    User->>App: Swipe "SLIDE TO TRIGGER SOS" (or Hold 2s)
    App->>App: Trigger Haptic Feedback (Vibration Wave)
    App->>LocalStorage: Fetch Emergency Contacts & Health Details
    App->>GPS: Request high-precision location coordinates
    GPS-->>App: Coords Locked (e.g. 19.0760° N, 72.8777° E)
    App->>App: Generate Google Maps locator link
    App->>SMS: Dispatch SMS with location & health details to guardians
    SMS-->>App: SMS Delivered successfully
    App->>Telephony: Initiate call to 112 (India Emergency Services)
    App->>App: Activate device alarm siren beacon
```

---

## 🛠️ Project Structure

This repository is split into two components:
1.  **Vite + React Web Simulator** (located in the root `/` folder): For instant testing, styling reviews, and visual simulation of device interactions in the browser.
2.  **React Native (Expo) Codebase** (located in `/guardline-mobile`): Ready to build and deploy for iOS and Android.

```
guardline/
├── docs/
│   └── images/              # Simulator screenshots
├── guardline-mobile/        # React Native (Expo) codebase
│   ├── App.js               # Mobile root layout & configuration
│   ├── package.json         # Mobile package dependencies
│   └── src/
│       └── components/
│           └── SOSButton.js # Production native SOS dialer & location fetching
├── package.json             # Web simulator configuration
├── src/                     # Web simulator source code
│   ├── App.jsx              # Web simulator main component (interactive phone)
│   └── index.css            # High-Stress UI stylesheets & design system
└── index.html               # Web entrypoint
```

---

## 🚀 Running the Web Simulator Locally

To test the high-stress UI, offline states, and emergency logs in your web browser:

1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Start the development server**:
    ```bash
    npm run dev
    ```
3.  Open the local address in your browser (usually `http://localhost:5173/`).
4.  Use the **Controller Panel** on the left to:
    *   Simulate going offline.
    *   Select different Indian cities (Delhi, Mumbai, Bengaluru, Odisha) to alter GPS mocks.
    *   Trigger mock cyclones or heavy monsoon warning notifications.

---

## 📱 Setting Up the Mobile App (React Native / Expo)

To set up the native app for iOS or Android:

1.  Navigate to the mobile folder:
    ```bash
    cd guardline-mobile
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the Expo development server:
    ```bash
    npx expo start
    ```
4.  Press `i` for iOS Simulator, `a` for Android Emulator, or scan the QR code on your phone using the **Expo Go** app.

---

## 🌟 Indian Version Specifications

*   **Primary Dialer Destination**: Mapped to **112** (Emergency Response Support System - ERSS of India), which integrates police, medical, and fire dispatch.
*   **Bilingual Translations**: Fully localized English and Hindi (हिन्दी) languages.
*   **Localized Guides**: Specific guides tailored for common regional challenges, such as **snakebite treatments** (highly critical in rural/semi-urban areas) and **heatstroke/loo (लू)** instructions.
*   **Aadhaar Support**: Profile includes optional Aadhaar details to help emergency personnel cross-reference details.
