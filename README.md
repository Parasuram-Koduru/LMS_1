# 🚀 Rocket LMS — Authentication Module

A production-grade React authentication UI for a Learning Management System.

---

## 📁 Project Structure

```
rocket-lms-auth/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx               # App entry point
    ├── index.css              # Global reset
    ├── App.jsx                # Router config
    ├── routes/
    │   ├── AdminDashboard.jsx
    │   ├── InstructorDashboard.jsx
    │   └── StudentDashboard.jsx
    └── features/auth/
        ├── auth.css           # All auth styles
        ├── constants.js       # Roles, stats
        ├── hooks/
        │   ├── useAuthForm.js
        │   └── usePasswordStrength.js
        ├── components/
        │   ├── LeftPanel.jsx
        │   ├── LoginForm.jsx
        │   ├── RegisterForm.jsx
        │   ├── InputField.jsx
        │   ├── RoleSelector.jsx
        │   ├── PasswordStrength.jsx
        │   ├── OAuthButtons.jsx
        │   └── ForgotPasswordModal.jsx
        └── pages/
            └── AuthPage.jsx
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18 or higher → https://nodejs.org
- npm (comes with Node)

### Steps

```bash
# 1. Extract the zip and enter the folder
cd rocket-lms-auth

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

App runs at → **http://localhost:3000**

---

## 🧪 Test Scenarios

| Scenario            | How to trigger                          |
|---------------------|-----------------------------------------|
| Successful login    | Any valid email + 8+ char password      |
| Error alert         | Use email: `fail@demo.com`              |
| Validation errors   | Click submit with empty fields          |
| Forgot password     | Click "Forgot password?" link           |
| Password strength   | Type in register password field         |
| Role redirect       | Select Admin / Instructor / Student     |

---

## 🔌 Connect Your Backend

In `src/features/auth/hooks/useAuthForm.js`, replace the mock delay:

```js
// Login
const res = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: fields.email, password: fields.password, role })
})
const data = await res.json()
if (!res.ok) { setErrors({ _global: data.message }); return }
localStorage.setItem('token', data.token)

// Register
const res = await fetch('/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ ...fields, role })
})
```

---

## 🎨 Design System

| Token         | Value     | Usage              |
|---------------|-----------|--------------------|
| Accent        | `#6C4EF6` | Buttons, focus     |
| Panel BG      | `#0F0E17` | Left dark panel    |
| Page BG       | `#F8F7F4` | Warm cream canvas  |
| Danger        | `#E5484D` | Errors             |
| Success       | `#30A46C` | Strong password    |

---

## 📦 Build for Production

```bash
npm run build
# Output in /dist folder — deploy to Vercel, Netlify, or any static host
```
