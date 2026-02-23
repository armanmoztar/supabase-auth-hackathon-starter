# Supabase Auth Hackathon Starter

A minimal Next.js starter project for implementing authentication with Supabase Auth.

This repository is designed for a 1-hour workshop where students will implement authentication features step-by-step in order to make a **simplified login system**. The codebase is intentionally minimal to allow for hands-on learning and customization.

---

## If this helped you during the workshop, please consider starring the repo!

---

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase Auth

---

## Getting Started

### 1. Clone the template

1. Click on the "Use this template" button at the top of the repository page
2. Create a new repository using this template
3. Clone your new repository to your local machine

### 2. Install dependencies

```bash
npm install
```

### 3. Create your environment file

Make your own `.env` file in the root of the project using the `.env.example` file as a template:

## Create a Supabase Project

We will use Supabase Auth for authentication, so you need to create a Supabase project and get your API keys.

1. Go to <https://supabase.com>
2. Create a new project
3. Go to **Settings → API**
4. Copy:
   - Project URL
   - anon public key
5. Paste them into `.env`

Make sure **Email authentication is enabled** under:

Authentication → Providers → Email

---

## Run the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## License

MIT License

---

## Acknowledgements

- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
