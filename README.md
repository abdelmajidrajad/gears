# 🎓 Gheras Academy - غراس العلم

**A comprehensive Learning Management System (LMS) for online and in-person education**

---

## 📖 Overview

**Gheras Academy (أكاديمية غراس العلم)** is a comprehensive educational platform designed to nurture a generation of students rooted in Islamic sciences. The platform combines online and in-person learning through an integrated system for content delivery, student tracking, assessments, certificates, and payments.

---

## 🚀 Key Features

### 🔐 Advanced Authentication System
- **Flexible login** with 3 methods: Email, Phone, or Telegram
- **Account registration** with instant OTP verification
- **Password recovery** via Email, Phone, or Telegram
- **Password strength meter** with clear security requirements
- **Mock credentials** for easy testing

### 🏗️ Project Architecture
- **Next.js 16** with App Router
- **TypeScript** for type-safe code
- **Tailwind CSS v4** with custom design system
- **Zod** for data validation
- **Custom React Hooks** (e.g., `usePhoneInput`)

### 🎨 Design System
- **Full Arabic support** (RTL)
- **Light/Dark modes** (in development)
- **Unified component library** (UI Kit)
- **Tajawal font** for Arabic & English

---

## 📁 Project Structure

```
gears-new-front-website/
├── app/                          # 🔹 Next.js Routes
│   ├── auth/                     #    Authentication pages
│   ├── layout.tsx                #    Main layout
│   ├── page.tsx                  #    Homepage
│   └── globals.css               #    Global styles
│
├── src/                          # 🔹 Source code
│   ├── features/                 # 🔥 Features (Feature-Based)
│   │   └── auth/                 #    Authentication feature
│   │       ├── components/       #       UI components
│   │       │   ├── CountrySelect.tsx  # Country selection
│   │       │   ├── Field.tsx          # Input field
│   │       │   ├── OtpInput.tsx       # OTP input
│   │       │   ├── PasswordStrength.tsx # Password strength meter
│   │       │   └── PhoneInput.tsx     # Phone input field
│   │       ├── config/           #       Configuration
│   │       │   └── loginMethods.ts    # Login methods
│   │       ├── data/             #       Static data
│   │       │   ├── authOptions.ts     # Auth options
│   │       │   └── mockData.ts        # Mock data
│   │       ├── hooks/            #       Custom hooks
│   │       │   └── usePhoneInput.ts   # Phone logic
│   │       ├── logic/            #       Business logic
│   │       │   └── passwordStrength.ts # Password evaluation
│   │       ├── pages/            #       Feature pages
│   │       │   ├── LoginPage.tsx      # Login page
│   │       │   ├── SignUp.tsx         # Registration page
│   │       │   ├── OtpVerification.tsx # OTP verification
│   │       │   └── ForgetPassword.tsx  # Password recovery
│   │       ├── schema/           #       Validation (Zod)
│   │       │   └── index.ts
│   │       └── type/             #       TypeScript types
│   │           └── index.ts
│   │
│   ├── types/                    # 🔹 Global types
│   │   └── user.ts               #    User definitions
│   │
│   └── utils/                    # 🔹 Utility functions
│       └── digits.ts             #    Number processing
│
├── public/                       # 🔹 Static files
│   ├── gheras-logo.png           #    Academy logo
│   └── favicon.ico
│
├── animations.css                # 🔹 Custom animations
├── tailwind.config.ts            # Tailwind configuration
├── next.config.ts                # Next.js configuration
├── postcss.config.mjs            # PostCSS configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies
└── THEME.md                      # Design system reference
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **Next.js** | 16.3.3 | Core framework |
| **React** | 19.2.8 | User interface |
| **TypeScript** | 5.9.3 | Type safety |
| **Tailwind CSS** | 4.3.3 | Styling |
| **Zod** | 4.5.4 | Data validation |
| **Lucide React** | 1.38.0 | Icons |

---

## 🚦 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/MostafaAmer-dev/gears-new-front-website.git
cd gears-new-front-website
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production

```bash
npm run build
npm start
```

---

## 🔑 Mock Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| Student | `student@giras.edu` | `student123` |
| Faculty | `faculty@giras.edu` | `faculty123` |
| Staff | `staff@giras.edu` | `staff123` |

**Mock OTP:** `123456`

---

## 🎯 Login Methods

Users can choose from multiple login options:

1. **Email** - Institutional email address
2. **Phone** - With country code selection
3. **Telegram** - Telegram username

---

## 📝 Registration Features

- **Real-time email validation**
- **Password strength meter** with 5 levels
- **Password confirmation** validation
- **Country code selection** with search
- **Phone number validation** per country
- **Optional Telegram field**

---

## 🎨 Design System

The project follows a unified design system documented in `THEME.md`:

### Core Colors

| Color | Hex | Usage |
| :--- | :--- | :--- |
| Navy (Primary) | `#1e3a5f` | Buttons, links, focus |
| Teal (Secondary) | `#0f766e` | Accents, gradients |
| Gold | `#e09f3e` | Hero gradient |
| Emerald | `#15825f` | Submit button gradient |

### Fonts
- **Primary font:** Tajawal (Arabic & English support)
- **Fallback:** Segoe UI, system-ui

---

## 🧩 Key Components

### `PhoneInput`
- Phone number input with country selection
- Automatic validation by selected country
- Automatic number formatting

### `PasswordStrength`
- Password strength meter (5 levels)
- Password requirements display
- Real-time validation feedback

### `OtpInput`
- 6-digit OTP input
- Automatic field navigation
- Paste support

### `CountrySelect`
- Country list with flags
- Search by name or code
- Priority ordering (Saudi Arabia, Egypt, Jordan...)

---

## 🌐 Internationalization (i18n)

The project supports both **Arabic** and **English**:

```typescript
// Using translations
const { t, dir } = useTranslation();
const label = t('login.signInHeading');
```

**Translation file:** `src/features/auth/i18n/i18n.tsx`

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "next": "16.3.3",
    "react": "19.2.8",
    "react-dom": "19.2.8",
    "lucide-react": "1.38.0",
    "zod": "4.5.4"
  },
  "devDependencies": {
    "tailwindcss": "4.3.3",
    "typescript": "5.9.3",
    "eslint": "9.39.5"
  }
}
```

---

## 🤝 Contributing

1. **Clone** the repository and **create a new branch**:

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Follow the conventions**:
    - Use `'use client'` for components with Hooks
    - Follow Feature-Based architecture
    - Use Zod for validation

3. **Test your code**:

   ```bash
   npm run lint
   npm run build
   ```

4. **Push changes** and **open a Pull Request**:

   ```bash
   git push origin feature/your-feature-name
   ```

---

## 📄 License

All rights reserved &copy; 2026 Gheras Academy (أكاديمية غراس العلم)

---

## 📞 Contact

- **Email:** support@giras.edu
- **Phone:** +1 (555) 248-9000
- **Telegram:** @GirasSupport

---

## 🙏 Acknowledgments

Special thanks to everyone who contributed to building this platform. May it be a source of beneficial knowledge.

---

**🌟 Gheras Academy for Sciences - أكاديمية غراس العلم للعلوم**