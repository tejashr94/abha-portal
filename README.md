# One Nation One Health Record – ABHA Integrated Platform
**Team ABHA** — Kapil Gupta (12404840) & Tejash Rai (12412964)

Unified National Digital Health Record Portal adhering to the Ayushman Bharat Digital Mission (ABDM) guidelines. Engineered with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS 4**, and **Supabase (PostgreSQL)**.

---

## 🌟 Key Capabilities
- **Universal Citizen Health ID:** Self-registration & ABHA ID creation (14-digit format `91-XXXX-XXXX-XXXX` and `@abdm` address).
- **Dual Engine Architecture:** Operates out-of-the-box in Mock Mode or with live cloud Supabase PostgreSQL database.
- **Role-Based Access Control (RBAC):** Five distinct operational consoles:
  - 🩺 **Doctor Console:** Patient lookup, clinical history examination, consultation note entry, prescription issuing, and electronic consent requests.
  - 👤 **Patient Health Locker:** Digital health records inspection, prescription timeline, high-tech consent management (grant/deny/revoke), and password updates.
  - 💊 **Pharmacy Portal:** Real-time prescription fulfillment queue and dispensing status logging.
  - 🔬 **Diagnostic Laboratory:** Digital report authoring, attachment upload, and verification logs.
  - 🛡️ **Administrator Hub:** Institutional onboarding, hospital beds/facility registry, user provisioning, and ABDM audit trail inspector.
- **Security & Consent Protocol:** High-tech cyber consent manager, tamper-evident audit logs, signed session cookies, and profile password management.

---

## 🚀 Quick Start

### 1. Installation
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Default Access Accounts (Password: `123456`)

| Role | Identifier / ABHA | Name | Facility |
|---|---|---|---|
| **Patient** | `tejash.rai@abdm` *(or `91987654321098`)* | Tejash Rai | Self |
| **Patient** | `kapil.gupta@abdm` *(or `91123456789012`)* | Kapil Gupta | Self |
| **Doctor** | `dr.ananya` | Dr. Ananya Sharma | AIIMS New Delhi |
| **Doctor** | `dr.rohan` | Dr. Rohan Verma | PGIMER Chandigarh |
| **Pharmacy** | `pharma.jak` | Jan Aushadhi Kendra | Ludhiana |
| **Laboratory** | `lab.lal` | Dr Lal PathLabs | Delhi |
| **Admin** | `admin` | National Health Authority Admin | MoHFW / ABDM |

> Users can change their password directly from **Dashboard → Profile & Settings**.

---

## 🗄️ Supabase Cloud Database Integration

1. Create a Supabase project at [https://supabase.com](https://supabase.com).
2. Go to **SQL Editor** (`>_`) and run `supabase/schema.sql`.
3. Create `.env.local` in the project root:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SESSION_SECRET=your-random-session-secret-key
```
4. Restart dev server (`npm run dev`). The portal automatically switches from mock data to live cloud Supabase tables.

---

## 📦 Production Build & Live Deployment

- **Live Production URL:** [https://abha-portal-pearl.vercel.app](https://abha-portal-pearl.vercel.app)
- **GitHub Repository:** [https://github.com/tejashr94/abha-portal](https://github.com/tejashr94/abha-portal)

```bash
npm run build
npm run start
```
Can also be deployed directly to Vercel, Netlify, or Docker with standard Next.js environment configurations.
