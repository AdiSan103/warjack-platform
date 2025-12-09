# Warung Bang Jack Delivery App

This project is a delivery/order application built with:

- **Next.js**
- **Tailwind CSS**
- **shadcn/ui**
- **Firebase** (use your own Firebase project)

The application runs on **port 3001** and includes authentication, data management, and WhatsApp integration.

---

## 🚀 Tech Stack

- **Next.js** – Fullstack React framework
- **Tailwind CSS** – Utility-first CSS framework
- **shadcn/ui** – Modern and customizable UI components
- **Firebase** – Authentication, Firestore, Storage

---

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Install Dependencies

```bash
npm install
```

Or using Yarn:

```bash
yarn install
```

---

## 🔧 Environment Configuration

Create a `.env.local` file in the project root and add your Firebase credentials:

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

> **Note:** You must create your own Firebase project and fill in these values.

---

## 🛠 Development

### Start in Development Mode

```bash
npm run dev
```

The application will run at:

```
http://localhost:3001
```

---

## 📦 Build & Production

### Build the Application

```bash
npm run build
```

### Start the Production Build

```bash
npm start
```

---

## 🧹 Linting

Run ESLint:

```bash
npm run lint
```

---

## 📂 Project Structure (Example)

```
src/
 ├─ app/
 ├─ components/
 ├─ lib/
 ├─ styles/
 └─ firebase/
```

---

## 📱 Additional Features

- WhatsApp integration via `NEXT_PUBLIC_WHATSAPP_NUMBER`
- Modular UI built with shadcn/ui
- Custom port configuration (3001)

---

## 📝 License

This project uses a free/open license based on your preference.

---

If you need additional documentation (API docs, folder architecture, deployment guide), let me know!
