# Setup Guide: Attendance, Task & Salary Portal (Firebase + GitHub Pages)

Ei project-ta **100% Free** (kono credit card ba domain lagbe na). Niche step-by-step follow korle 10–15 minute-er moddhei tomar puro system live hoye jabe.

## Project-e Ki Ki File Ache

- `index.html` — **Employee Portal** (Login korlei auto attendance + 4-step Task Board + personal attendance/salary history)
- `admin.html` — **Admin Dashboard** (Live Analytics, Charts, Task Assign, Manual Attendance, Salary Paid/Pending Tracker, Add Employees, CSV Export)
- `firebase-config.js` — Tomar Firebase keys, Admin Email, ar Office Rules (ekhanei sob setting)
- `firestore.rules` — Database Security Rules (copy-paste korar jonno)

---

## Step 1: Firebase Project Create Kora (Free Spark Plan)

1. Browser-e jao: `https://console.firebase.google.com/` ar tomar Google account diye sign in koro.
2. **Create a project** (ba **Add project**)-e click koro.
3. Project name dao (jemon: `office-attendance-portal`) -> **Continue**.
4. Google Analytics off kore dite paro (dorkar nei) -> **Create project** -> **Continue**.

---

## Step 2: Authentication (Email & Password Login) ON Kora

1. Left sidebar-e **Build -> Authentication** -> **Get started**.
2. **Sign-in method** tab-e **Email/Password**-e click koro.
3. Prothom toggle (**Email/Password**) **Enable** koro -> **Save**.
4. Ebar **Users** tab-e jao -> **Add user**-e click koro.
5. Tomar **Admin Email** ar ekta strong **Password** diye **Add user** click koro (ei email-tai tumi `admin.html` login-e use korbe).

---

## Step 3: Firestore Database Create & Security Rules Set Kora

1. Left sidebar-e **Build -> Firestore Database** -> **Create database**.
2. Location select koro: **`asia-south1 (Mumbai)`** (India/Assam-er jonno sobcheye fast!) -> **Next**.
3. **Start in production mode** select kore **Create** click koro.
4. Database toiri hoye gele uporer **Rules** tab-e click koro.
5. Project-er `firestore.rules` file-er puro code copy kore ekhane paste koro.
6. **Important:** Line 7-e `'admin@yourcompany.com'`-er jaygay tomar Step 2-er Admin Email-ta bosao, tarpor **Publish** click koro.

---

## Step 4: Firebase Config Copy Kore `firebase-config.js`-e Bosano

1. Left sidebar-er upore **Project Overview**-er pashe **Gear icon -> Project settings**-e jao.
2. Niche scroll kore **Your apps** section-e **Web icon (`</>`)**-e click koro.
3. App nickname dao (jemon `portal-web`) -> **Register app**.
4. Screen-e ekta `firebaseConfig = { ... }` code dekhabe — oikhan theke `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId` copy koro.
5. Tomar folder-er `firebase-config.js` file-ta open koro:
   - `firebaseConfig`-er value-gulo replace koro.
   - `ADMIN_EMAILS`-e `"admin@yourcompany.com"`-er jaygay tomar Admin Email bosao.
   - `OFFICE_CONFIG`-e `companyName`, `lateAfter` (jemon `"10:15"`), `workingDaysPerMonth` (jemon `26`) nijer moto set koro.
   - *(Optional)* Office GPS lock on korte chaile `enableGpsCheck: true` kore Google Maps theke office-er `officeLat` ar `officeLng` boshiye dio.

---

## Step 5: GitHub Pages-e Free Host Kora

1. `https://github.com`-e login koro ar **New repository** (`+` icon) click koro.
2. Repository name dao (jemon `office-portal`), **Public** select koro -> **Create repository**.
3. **uploading an existing file** link-e click koro ar unzip kora 4-te file (`index.html`, `admin.html`, `firebase-config.js`, `firestore.rules`) drag & drop kore **Commit changes** click koro.
4. Repository-r upore **Settings** tab -> Left sidebar-e **Pages**.
5. **Source:** `Deploy from a branch` -> **Branch:** `main` ar `/ (root)` select kore **Save** click koro.
6. 1–2 minute wait kore page refresh korlei upore tomar live URL dekhabe:
   - **Employee Portal Link:** `https://<tomar-username>.github.io/office-portal/`
   - **Admin Dashboard Link:** `https://<tomar-username>.github.io/office-portal/admin.html`

---

## Step 6: Prothombar Use Korar Niyom

1. Prothome tomar **Admin Dashboard** (`admin.html`) link open kore Step 2-e banano Admin Email ar Password diye login koro.
2. **Employees** tab-e giye tomar staff-der add koro (Name, Role, Email, Password, Salary). System automatic tader login account create kore debe!
3. Ebar employee-der **Employee Portal Link** ar tader email/password diye dao. Tara office-e eshe login korlei attendance automatic record hoye jabe, ar tumi **Task Manager** theke tader task assign korte parbe.
