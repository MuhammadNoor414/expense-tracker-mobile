# 💸 Expense Tracker (React Native)

A clean, offline-first personal expense tracker built with **Expo**, **React Native**, and **TypeScript**. Record spending, categorize transactions, and visualize where your money goes — all stored locally on the device.

<p align="center">
  <img alt="Expo" src="https://img.shields.io/badge/Expo-51-000020?logo=expo&logoColor=white" />
  <img alt="React Native" src="https://img.shields.io/badge/React%20Native-0.74-61DAFB?logo=react&logoColor=black" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green" />
</p>

## ✨ Features

- **Add & categorize expenses** across 7 categories (food, transport, shopping, bills, etc.)
- **Monthly summary** card showing current-month spending at a glance
- **Statistics screen** with per-category breakdown and animated progress bars
- **Offline-first persistence** via AsyncStorage — your data stays on device
- **Long-press to delete** with confirmation
- **Fully typed** with TypeScript strict mode and path aliases (`@/*`)
- **Dark, modern UI** with a reusable component system

## 📱 Screens

| Home | Add Expense | Statistics |
| --- | --- | --- |
| Monthly total + transaction list | Amount, title, category, note | Category breakdown bars |

## 🏗️ Tech & Architecture

```
src/
├── components/      # Reusable UI (Button, ExpenseItem, SummaryCard, CategoryPicker)
├── context/         # ExpenseContext — global state + persistence
├── navigation/      # Bottom-tab navigator
├── screens/         # Home, AddExpense, Stats
├── theme/           # Colors, spacing, categories
├── types/           # Shared TypeScript types
└── utils/           # Currency/date formatting, storage helpers
```

- **State management:** React Context + hooks (`useExpenses`)
- **Persistence:** `@react-native-async-storage/async-storage`
- **Navigation:** `@react-navigation/bottom-tabs`
- **Type safety:** `strict: true`, no implicit `any`

## 🚀 Getting Started

```bash
# install dependencies
npm install

# start the Expo dev server
npm start

# run on a device/simulator
npm run ios       # iOS simulator
npm run android   # Android emulator
npm run web       # web preview
```

Scan the QR code with the **Expo Go** app to run it on your phone.

## 🧪 Type checking

```bash
npm run tsc
```

## 🗺️ Roadmap

- [ ] Budgets & monthly limits with alerts
- [ ] Export to CSV
- [ ] Recurring expenses
- [ ] Cloud sync

## 📄 License

MIT © Muhammad Noor
