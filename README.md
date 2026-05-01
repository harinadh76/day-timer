# Day Circle

Minimal Android-focused React Native app built with Expo prebuild. It shows the current day as a circular progress ring, updates the main app once per minute, and includes an Android home screen widget that refreshes every 15 minutes.

## Stack

- Expo SDK 54
- React Native
- `react-native-svg` for the in-app circular ring
- Native Android `AppWidgetProvider` for the home screen widget

## Project Structure

- `App.tsx`: main screen composition
- `src/lib/dayProgress.ts`: pure time math and formatting
- `src/hooks/useMinuteProgress.ts`: minute-aligned updates
- `src/components/DayRing.tsx`: animated SVG ring
- `android/app/src/main/java/com/harinadh/daycircle/widget/*`: native widget code
- `android/app/src/main/res/layout/day_circle_widget.xml`: widget layout
- `android/app/src/main/res/xml/day_circle_widget_info.xml`: widget metadata

## Requirements

- Node.js `20.19.4+`
- Java `17+`
- Android Studio with SDK/Platform tools installed
- An Android device or emulator

## Setup

```bash
npm install
npm run android
```

If you need to regenerate native Android files from Expo config:

```bash
npm run prebuild:android
```

## How the App Works

- A day is treated as `1440` total minutes.
- The app calculates elapsed minutes from local time since `12:00 AM`.
- Remaining minutes and completion percentage are derived from that value.
- UI updates are aligned to the next minute boundary instead of using a constant interval.

## Widget Implementation

React Native cannot render directly inside a standard Android home screen widget. The widget is therefore implemented natively with:

- `DayCircleWidgetProvider.kt`: receives widget update events
- `DayCircleWidgetRenderer.kt`: draws a circular progress bitmap with Android Canvas
- `DayCircleWidgetBootReceiver.kt`: restores the widget refresh schedule after reboot or app update

The widget uses a `RemoteViews` layout and injects a generated ring bitmap plus the remaining time and completion text.

## Battery Optimization Notes

- The main app updates once per minute only.
- The minute timer is aligned to the next minute boundary to avoid drift and extra wakeups.
- The widget uses `AlarmManager.setInexactRepeating(...)` every 15 minutes.
- The widget does not use exact alarms or second-level refreshes.
- The widget uses a native bitmap render once per update instead of keeping a JS runtime alive.

## Verification

- TypeScript check: `npx tsc --noEmit`

Native Android compilation was not executed in this environment because no local Java runtime was available.
