# ReachInbox Email Scheduler Assignment

This project is a full-stack email scheduling system built with:

* **Backend**: Node.js, Express, Prisma, PostgreSQL, BullMQ, Redis
* **Frontend**: Next.js, NextAuth (Google Login)
* **Email Service**: Ethereal SMTP (for testing)

---

## 🚀 Features

* Google OAuth Login
* Schedule emails for future time
* Emails stored in PostgreSQL
* BullMQ queue processes emails at scheduled time
* Rate limiting per sender (emails/hour)
* Dashboard shows scheduled emails
* Email status updates to `sent`
* Emails visible in Ethereal inbox

---

## 🧱 Tech Stack

| Layer    | Tech                        |
| -------- | --------------------------- |
| Frontend | Next.js, Tailwind, NextAuth |
| Backend  | Express, Prisma             |
| Queue    | BullMQ + Redis              |
| DB       | PostgreSQL                  |
| Mail     | Nodemailer + Ethereal       |

---

## ⚙️ Environment Variables

### Backend `.env`

```
DATABASE_URL=postgresql://postgres:password@localhost:5432/reachinbox
ETHEREAL_USER=your_ethereal_user
ETHEREAL_PASS=your_ethereal_pass
MAX_EMAILS_PER_HOUR=5
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

### Frontend `.env.local`

```
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXTAUTH_SECRET=any_random_string
NEXTAUTH_URL=http://localhost:3000
```

---

## ▶️ How to Run the Project

### 1️⃣ Start Redis

```
redis-server
```

### 2️⃣ Start Backend

```
cd backend
npm install
npx prisma migrate dev
npm run dev
```

### 3️⃣ Start Worker (new terminal)

```
cd backend
npm run worker
```

### 4️⃣ Start Frontend (new terminal)

```
cd frontend
npm install
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

---

## 🧪 Testing Flow

1. Login with Google
2. Schedule email via API
3. Check dashboard for scheduled emails
4. After scheduled time, check Ethereal inbox
5. Status becomes `sent`

---

## 📸 Screenshots

