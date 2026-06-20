# EMI / Loan Calculator

A free, no-signup EMI calculator. Enter loan amount, interest rate, and
tenure to see the monthly EMI, total interest, and a full year-by-year
repayment schedule.

Built with Next.js 14 (App Router) + Tailwind CSS.

## 1. Before you do anything: fill in your details

Open `app/page.tsx`, scroll to the `<footer>` near the bottom, and replace:

- `[Your Full Name]` → your real full name
- `youremail@example.com` (appears twice) → your real, reachable email

This is a mandatory requirement for the Digital Heroes trial task — they
will check it.

## 2. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "EMI loan calculator"
git branch -M main
git remote add origin https://github.com/<your-username>/emi-loan-calculator.git
git push -u origin main
```

Make sure the repo is **public**.

## 4. Deploy on Vercel (free Hobby plan)

1. Go to vercel.com, sign in with GitHub (free, no card needed).
2. Click "Add New Project", import the `emi-loan-calculator` repo.
3. Leave all settings as default (Vercel auto-detects Next.js) and click Deploy.
4. Copy the live URL it gives you (something like
   `emi-loan-calculator.vercel.app`).

No payment step will appear anywhere in this flow on the Hobby plan.

## 5. Submit

You'll need:

- Live Vercel URL
- Public GitHub repo link
- Your full name + email (already on the page)
- One line on what the tool is and why you've used something like it
- Link to your portfolio with this project added

## How the EMI math works

Standard reducing-balance EMI formula:

```
EMI = P × r × (1+r)^n / ((1+r)^n − 1)
```

where `P` = principal, `r` = monthly interest rate (annual rate ÷ 12 ÷ 100),
`n` = number of monthly installments. The amortization schedule then walks
month by month, splitting each EMI into interest (on the remaining balance)
and principal, until the balance reaches zero.



### Hi, I'm Vanshika 👋

Web developer exploring frontend + full-stack projects.

**Featured project**
🔗 [EMI / Loan Calculator](https://emi-loan-calculator-five.vercel.app) — a free tool to calculate EMI, total interest, and full repayment schedule for any loan. [Source](https://github.com/vanshi0106/emi-loan-calculator)
