# 🔐 Next.js 15 Google OAuth Starter Kit

A **Next.js 15 authentication starter kit** using **Google OAuth**, **JWT**, **Prisma**, and **bcrypt**.  
This starter kit makes it easy for developers to **integrate Google login** and secure authentication into their Next.js projects.

---

## 🚀 Features

- ✅ **Google OAuth 2.0 Authentication** (via Auth.js / NextAuth)
- ✅ **JWT-based session management**
- ✅ **Prisma ORM** for database integration
- ✅ **bcrypt** for secure password hashing (optional email/password login)
- ✅ **Protected routes** using server-side session validation
- ✅ Minimal, clean, and beginner-friendly starter template

---

## 🛠️ Tech Stack

- [Next.js 15](https://nextjs.org/) – React framework
- [Auth.js / NextAuth](https://authjs.dev/) – OAuth handling
- [Prisma](https://www.prisma.io/) – Database ORM
- [JWT](https://jwt.io/) – Secure authentication
- [bcrypt](https://www.npmjs.com/package/bcryptjs) – Password hashing
- [TypeScript](https://www.typescriptlang.org/) *(optional if enabled)*

---

## 📌 Requirements

- **Node.js** >= 18+
- **npm** or **yarn**
- **Google Cloud OAuth Credentials**
- **Database** (PostgreSQL, MySQL, SQLite, etc.)

---

## ⚡ Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/harsh6183/nextjs-google-oauth-starter.git
cd nextjs-google-oauth-starter  

```

### 2️⃣ Install Dependencies  
```bash
npm install
# or
yarn install

```
### 3️⃣ Set Up Environment Variables

Create a .env file in the root directory and add:

```bash

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# NextAuth Config
NEXTAUTH_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret_key

# Database URL (Prisma)
DATABASE_URL=your_database_connection_string  

```
### 4️⃣ Set Up Prisma  

Generate the Prisma client:
```bash
npx prisma generate
```

Run the initial migration:
```bash
npx prisma migrate dev --name init
```
Check the Prisma schema inside prisma/schema.prisma.  


### 5️⃣ Run the Development Server  
```bash
npm run dev
# or
yarn dev
```
Your app will be live at http://localhost:3000  

### 🤝 Contributing

Contributions are welcome! 🙌
If you'd like to improve this starter kit:

1.Fork the repo

2.Create a feature branch

```bash
git checkout -b feature/your-feature

```
3.Commit your changes
```bash
git commit -m "feat: add your feature"

```
4.Push to your fork
```bash
git push origin feature/your-feature

```
Open a Pull Request

📄 License

This project is open source and licensed under the MIT License
.

⭐ Support

If you find this starter kit helpful, star the repo 🌟
It motivates me to build more open-source tools!

🏷️ Recommended GitHub Topics
nextjs, google-oauth, nextauth, jwt, prisma, bcrypt, authentication, oauth2, starter-kit, boilerplate

Next Steps

✅ Improve documentation

✅ Add multiple OAuth providers

✅ Add testing setup (Jest / Playwright)

✅ Add production deployment guide