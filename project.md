# GuardLine India - Detailed Project Specification & Architecture

This document provides a comprehensive technical overview, structural design, and runtime flowcharts for the **GuardLine** emergency response application, localized for Indian emergency infrastructure (112 ERSS).

---

## 📋 1. Project Overview

GuardLine is designed to provide high-reliability emergency services and real-time disaster alerts in stressful situations. The application operates under a **"High-Stress UI"** philosophy: minimal menus, oversized controls, high-contrast aesthetics (Emergency Red & Dark Blue), and bilingual capability (English and Hindi).

### Core Features:
1.  **Bilingual Crisis SOS**: Mapped to **112 (India's national emergency responder)**. Triggers a background dispatch containing GPS coordinates, a Google Maps link, and the user's blood type/allergies via SMS to pre-defined contacts, followed by a voice call to 112.
2.  **IMD-filtered Disaster Alerts**: Background monitors query weather warnings (heatwaves, heavy rain, cyclones, earthquakes). Alerts are filtered locally and only trigger push notifications if the threat is within a **50km radius** of the user's coordinates.
3.  **Offline First-Aid Guide**: Interactive, text-scalable guides for CPR, snakebites, heatstroke, and bleeding control that do not require internet access.
4.  **Local Profile Storage**: Secure offline storage for medical details (blood type, allergies, Aadhaar number) and guardian contact details.

---

## ⚙️ 2. Flow Diagrams

Below are the detailed operational flow diagrams illustrating system design, SOS triggers, and background alert polling.

### A. High-Level Component & System Architecture
Shows the interactions between frontend screens, local storage, device sensors, and external Indian services.

```mermaid
graph TD
    subgraph Client App (React Native / Web Simulator)
        UI[High-Stress UI Viewport]
        Lang[Language Switcher: EN / हिन्दी]
        A11y[Aad11y Font Scaler]
        
        UI --> Home[Home Screen]
        UI --> Safety[Safety Screen]
        UI --> Profile[Profile Screen]
        
        Home --> SOS[SOS Activation Controller]
        Home --> Weather[IMD Alerts Widget]
        Safety --> Guides[Bilingual First-Aid Database]
        Profile --> ProfileForm[Medical & Contacts Settings]
    end

    subgraph Native Device Services
        GPS[GPS Location Hook]
        Haptics[Haptics / Vibrate Engine]
        SMS[Cellular SMS Service]
        Dialer[Voice Call Dialer]
        Audio[Beacon/Siren Synthesizer]
        Storage[(Secure Async Storage / LocalStorage)]
    end
    
    subgraph External Infrastructure
        CellNetwork[GSM/LTE Cellular Network]
        ERSS[112 ERSS Responder Center]
        IMD[Indian Meteorological Dept APIs]
    end

    SOS --> GPS
    SOS --> Haptics
    SOS --> Audio
    SOS --> Storage
    
    Storage --> SMS
    GPS --> SMS
    SMS --> CellNetwork
    CellNetwork --> ERSS
    
    SOS --> Dialer
    Dialer --> ERSS
    
    IMD -->|JSON Feed| Weather
    ProfileForm --> Storage
```

---

### B. SOS Trigger & Dispatch Logic Flowchart
Illustrates the anti-accident verification gate, coordinate locking, messaging dispatch, and call routing sequence.

```mermaid
flowchart TD
    Start([User Initiates SOS]) --> Gesture{Trigger Mode?}
    
    Gesture -->|Slide Mode| Slide[Slide Emergency Slider fully to the right]
    Gesture -->|Long-Press Mode| Hold[Hold red SOS button for 2.0 seconds]
    
    Slide --> DragProgress{Slider Swiped?}
    Hold --> PressProgress{Press Duration >= 2s?}
    
    DragProgress -->|No| CancelDrag[Reset Slider Position] --> Start
    DragProgress -->|Yes| Lock[Trigger Haptic Feedback & Pulse Animation]
    
    PressProgress -->|No| CancelPress[Reset Circular Progress] --> Start
    PressProgress -->|Yes| Lock
    
    Lock --> InitLogs[Show SOS Overlay & Start Siren Beacon]
    InitLogs --> ReadStorage[Retrieve Guardian Contacts & Blood Type from Local Storage]
    
    ReadStorage --> GetGPS[Query Device Geolocation Services]
    
    GetGPS --> GPSCheck{GPS Lock Successful?}
    GPSCheck -->|Yes| FormatMsg[Format Message with GPS Coordinates & Google Maps Link]
    GPSCheck -->|No| FormatFallback[Format Message with Last Known GPS Coordinates / Cell ID]
    
    FormatMsg --> SendSMS[Dispatch SMS to registered guardian phone numbers]
    FormatFallback --> SendSMS
    
    SendSMS --> Call112[Redirect phone system to voice dialer: 112]
    Call112 --> PlaySiren[Siren loop plays on device speaker]
    PlaySiren --> End([SOS Execution Completed])
```

---

### C. Background Disaster Alerts & Geofilter Pipeline
Explains how real-time feeds are processed and geofiltered locally on the client to prevent battery drain and notification fatigue.

```mermaid
flowchart TD
    StartPolling([Start Background Polling Timer - 15 min interval]) --> QueryIMD[Fetch JSON alert feed from IMD / Disaster Portal]
    
    QueryIMD --> FetchGeo[Fetch User's Current GPS Location]
    
    FetchGeo --> ValidateFeed{Fetch & Location OK?}
    ValidateFeed -->|No| HandleError[Log error locally / retry with backoff] --> End
    ValidateFeed -->|Yes| LoopAlerts[Loop through active regional alerts]
    
    LoopAlerts --> DistanceCalc[Calculate Haversine distance between Alert Center and User Coords]
    
    DistanceCalc --> DistanceCheck{Distance <= 50 km?}
    DistanceCheck -->|Yes| CheckType{Alert Severity?}
    DistanceCheck -->|No| Ignore[Ignore Alert - No notification] --> NextAlert
    
    CheckType -->|Red Alert / Severe| PushCritical[Trigger Loud Push Notification & Vibration]
    CheckType -->|Orange / Moderate| PushNormal[Trigger Standard Push Notification]
    
    PushCritical --> RenderWidget[Update Home Screen Alert Widget]
    PushNormal --> RenderWidget
    
    RenderWidget --> NextAlert{More alerts in feed?}
    NextAlert -->|Yes| LoopAlerts
    NextAlert -->|No| End([Polling Cycle Complete])
```

---

## 🛠️ 3. Development Stack Configuration

*   **Frontend Mobile**: React Native + Expo.
    *   `expo-location`: Fetches user coords with high accuracy.
    *   `expo-sms`: Compiles and sends the text messages locally.
    *   `expo-haptics`: Directs vibration feedback.
    *   `AsyncStorage`: Maintains secure, offline profile details.
*   **Web Simulation**: React (Vite environment) styled using custom high-stress CSS tokens, supporting HTML5 Geolocation and Web Audio API-synthesized sirens.
