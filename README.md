# FitTrack — Full Setup Instructions
## Copy this entire document and send it to your AI assistant to get help setting up.

---

# PROJECT OVERVIEW

This is a personal fitness tracking web app built with:
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (cloud database)
- Vercel (hosting)

The app tracks: calories, macros, water intake, weight, habits, and daily check-ins.

---

# WHAT YOU NEED TO DO (IN ORDER)

1. Create a Supabase account and database
2. Run the SQL schema to create all tables
3. Get your Supabase API keys
4. Install Node.js on your computer
5. Install the project dependencies
6. Add your Supabase keys to the project
7. Deploy to Vercel
8. Add the app to your iPhone home screen

---

# STEP 1 — CREATE SUPABASE ACCOUNT

1. Open your browser and go to: https://supabase.com
2. Click the green button that says "Start your project"
3. Sign up using GitHub or your email address
4. After signing in, click "New project"
5. Fill in:
   - Organization: your name or anything
   - Project name: fittrack
   - Database password: make a strong password and SAVE IT somewhere
   - Region: pick the one closest to where you live
6. Click "Create new project"
7. Wait about 60 seconds for it to finish loading

---

# STEP 2 — RUN THE DATABASE SCHEMA

This creates all the tables the app needs.

1. In your Supabase project, look at the left sidebar
2. Click "SQL Editor" (it has a code icon)
3. Click "New query" at the top
4. Open the file called: lib/schema.sql (it's inside the project folder you downloaded)
5. Select all the text in that file (Ctrl+A or Cmd+A)
6. Copy it
7. Go back to Supabase SQL Editor and paste it into the text box
8. Click the green "Run" button at the bottom right
9. You should see "Success. No rows returned" — that means it worked

---

# STEP 3 — GET YOUR SUPABASE API KEYS

1. In your Supabase project, click "Settings" in the left sidebar (gear icon at the bottom)
2. Click "API" in the settings menu
3. You will see two things you need to copy:
   - "Project URL" — looks like: https://abcdefghijklm.supabase.co
   - "anon public" key — a very long string starting with "eyJ..."
4. Copy both of these and paste them into a notes app on your phone so you have them ready

---

# STEP 4 — INSTALL NODE.JS ON YOUR COMPUTER

Node.js is required to run and deploy the app.

1. Go to: https://nodejs.org
2. Download the version that says "LTS" (the left button, recommended for most users)
3. Open the downloaded file and install it (just click Next/Continue through all the steps)
4. To confirm it installed correctly:
   - On Mac: open the Terminal app (search "Terminal" in Spotlight)
   - On Windows: open Command Prompt (search "cmd" in Start menu)
   - Type: node --version
   - Press Enter
   - You should see something like: v20.11.0
   - If you see a version number, Node.js is installed correctly

---

# STEP 5 — INSTALL PROJECT DEPENDENCIES

1. Unzip the fittrack.zip file you downloaded
2. You should now have a folder called "fitness-tracker"
3. Open Terminal (Mac) or Command Prompt (Windows)
4. Navigate into the project folder by typing:

On Mac:
cd Downloads/fitness-tracker

On Windows:
cd Downloads\fitness-tracker

(If your Downloads folder is in a different location, adjust the path)

5. Once you are inside the folder, type this command and press Enter:
npm install

6. Wait for it to finish. You will see a lot of text scrolling. This is normal.
7. When it says something like "added 312 packages" it is done.

---

# STEP 6 — ADD YOUR SUPABASE KEYS TO THE PROJECT

1. Inside the fitness-tracker folder, find the file called: .env.local.example
2. Make a copy of it and rename the copy to exactly: .env.local
   (remove the word "example" from the name)
3. Open .env.local in any text editor (Notepad on Windows, TextEdit on Mac)
4. You will see two lines:

NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

5. Replace the placeholder values with your actual keys from Step 3:

NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklm.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

6. Save the file

---

# STEP 7 — DEPLOY TO VERCEL

Vercel hosts your app online for free so you can access it from your iPhone anywhere.

1. Go to: https://vercel.com
2. Click "Sign Up" and create a free account (use GitHub or email)
3. Go back to your Terminal / Command Prompt (still inside the fitness-tracker folder)
4. Type this command and press Enter:
npx vercel

5. It will ask you a series of questions. Answer them like this:
   - "Set up and deploy?" → type Y and press Enter
   - "Which scope?" → press Enter to select your account
   - "Link to existing project?" → type N and press Enter
   - "What's your project's name?" → type fittrack and press Enter
   - "In which directory is your code located?" → press Enter (leave it as ./)
   - "Want to modify these settings?" → type N and press Enter

6. It will then deploy. Watch for this question during deployment:
   "Would you like to add Environment Variables?"
   Type Y and press Enter

7. Add your first variable:
   - Name: NEXT_PUBLIC_SUPABASE_URL
   - Value: paste your Supabase Project URL
   - Press Enter

8. Add your second variable:
   - Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
   - Value: paste your Supabase anon key
   - Press Enter

9. When finished, Vercel will give you a URL that looks like:
   https://fittrack-yourusername.vercel.app

10. Copy that URL. That is your app. It is live right now.

---

# STEP 8 — OPEN ON IPHONE AND ADD TO HOME SCREEN

1. On your iPhone, open Safari (must be Safari, not Chrome)
2. Type your Vercel URL into the address bar and go to it
3. The app should load with a dark background
4. At the bottom of Safari, tap the Share button (the square with an arrow pointing up)
5. Scroll down in the share menu
6. Tap "Add to Home Screen"
7. Change the name to: FitTrack
8. Tap "Add" in the top right corner
9. The app icon now appears on your iPhone home screen
10. Tap it — it opens full screen like a native app

---

# FIRST TIME USING THE APP

When you open FitTrack for the first time:

1. It will show a welcome screen saying "Set Up My Goals"
2. Tap that button
3. Fill in your details:
   - Choose kg or lbs
   - Select your gender
   - Enter your age
   - Enter your height in cm
   - Enter your current weight
   - Enter your goal weight
4. Tap Next
5. Choose your goal: Lose Fat, Gain Muscle, or Maintain
6. Choose your activity level
7. Tap Preview to see your calculated targets
8. Tap Save Goals
9. You will be taken to the dashboard

The app has automatically calculated your:
- Daily calorie goal
- Protein target
- Carbs target
- Fat target
- Water target

---

# APP NAVIGATION

The app has 6 sections accessible from the bottom bar:

- Home (dashboard) — daily overview of all your stats
- Food — log your meals broken into Breakfast, Lunch, Dinner, Snacks
- Water — quick-add water buttons and daily progress ring
- Weight — log weight, see chart, track progress to goal
- Stats — weekly charts for calories, macros, and weight
- Habits — daily habit checklist and mood/energy check-in

---

# HOW TO LOG FOOD

1. Tap "Food" in the bottom navigation
2. Find the meal section (Breakfast, Lunch, Dinner, or Snacks)
3. Tap the "Add" button next to the meal
4. A menu appears with two tabs:
   - "My Foods" — search foods you have saved before
   - "Manual Entry" — type in a new food manually
5. For Manual Entry, fill in:
   - Food name (required)
   - Calories (required)
   - Protein, Carbs, Fat (optional but recommended)
   - Quantity and unit
6. Check "Save to my foods library" to save it for quick access next time
7. Tap "Add Food"

---

# HOW TO UPDATE YOUR GOALS LATER

1. Tap the settings icon (gear) in the top right of the dashboard
2. Or tap the Goals page (gear icon)
3. Go through the 3-step form again with your new stats
4. Tap Save — all targets update automatically

---

# FOLDER STRUCTURE (FOR FUTURE EDITS)

If you want to change something later, here is where everything lives:

app/page.tsx                    → Dashboard (home screen)
app/food/page.tsx               → Food logging page
app/water/page.tsx              → Water tracking page
app/weight/page.tsx             → Weight tracking page
app/goals/page.tsx              → Goals setup page
app/analytics/page.tsx          → Charts and stats page
app/habits/page.tsx             → Habits and check-in page

components/dashboard/           → Dashboard widget components
components/food/                → Food logging components
components/water/               → Water tracking components
components/weight/              → Weight tracking components
components/habits/              → Habits components
components/charts/              → Chart components
components/goals/               → Goals form component
components/ui/                  → Reusable UI elements (Button, Card, Input, Modal...)
components/layout/              → App shell, bottom navigation, header

features/goals/goalCalculations.ts  → All calorie and macro math lives here
services/                       → All database calls (Supabase)
hooks/                          → React data hooks for each feature
types/index.ts                  → All TypeScript type definitions
constants/index.ts              → App-wide constants (activity levels, meal types, etc.)
utils/                          → Date formatting, number formatting, helpers
lib/schema.sql                  → The SQL that creates your database tables
lib/supabase.ts                 → Supabase client connection

---

# HOW TO REDEPLOY AFTER MAKING CHANGES

If you edit any files and want to update the live app:

1. Open Terminal inside the fitness-tracker folder
2. Run: npx vercel --prod
3. Wait ~30 seconds
4. Your changes are live

---

# TROUBLESHOOTING

Problem: "Cannot find module" error when running npm install
Solution: Make sure you are inside the fitness-tracker folder in your terminal. Run: pwd (Mac) or cd (Windows) to see your current location.

Problem: App loads but shows an error about Supabase
Solution: Check that your .env.local file exists (not .env.local.example) and that the keys are correct with no extra spaces.

Problem: SQL Editor shows an error when running schema
Solution: Try selecting all the SQL text again and running it. If specific tables already exist, that is fine — the schema uses "IF NOT EXISTS" so it is safe to run multiple times.

Problem: Vercel deployment fails
Solution: Make sure you added both environment variables (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY) during the deployment process.

Problem: App does not appear after "Add to Home Screen"
Solution: Must use Safari on iPhone. Chrome and other browsers do not support "Add to Home Screen" properly on iOS.

---

# TECH STACK SUMMARY (for your AI assistant)

- Framework: Next.js 14 with App Router
- Language: TypeScript
- Styling: Tailwind CSS with dark mode
- Database: Supabase (PostgreSQL)
- Hosting: Vercel
- Charts: Recharts
- Icons: Lucide React
- Date handling: date-fns
