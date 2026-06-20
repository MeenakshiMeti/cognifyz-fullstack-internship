# Cognifyz Full Stack Development Internship

Full stack development internship projects for **Cognifyz Technologies** — 8 progressively advanced tasks covering server-side rendering, validation, responsive design, REST APIs, database integration, authentication, external API consumption, and background job processing.

> 🎓 Internship Program: Full Stack Development
> 🏢 Cognifyz Technologies — *Where Data Meets Intelligence*
> 👩‍💻 Built by [Meenakshi Meti](https://github.com/MeenakshiMeti)

---

## 📁 Repository Structure

```
cognifyz-internship/
├── task1/      → HTML Structure & Basic Server Interaction
├── task2/      → Inline Styles, Validation & Server-Side Storage
├── task3/      → Advanced CSS & Responsive Design
├── task4/      → Complex Validation & Dynamic DOM Manipulation
├── task5/      → API Integration & Front-End Interaction
├── task6/      → Database Integration & User Authentication
├── task7/      → Advanced API Usage & External API Integration
├── task8/      → Advanced Server-Side Functionality
└── screenshots/ → Visual proof of each task running
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Backend | Node.js, Express.js |
| Templating | EJS (Tasks 1–4) |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT, bcryptjs |
| External API | GitHub REST API (OAuth-style Bearer token) |
| Frontend | Vanilla JavaScript, Bootstrap 5 |
| Other | express-rate-limit, dotenv, custom job queue & caching layer |

---

## ✅ Task Breakdown

### Task 1 — HTML Structure & Basic Server Interaction
Server-side rendering with Express + EJS. A form submits to a backend endpoint, which dynamically renders the result.

![Task 1](screenshots/task1/form-and-result.png)

**Run:**
```bash
cd task1
npm install
node server.js
```

---

### Task 2 — Inline Styles, Validation & Server-Side Storage
Dual-layer validation — inline JavaScript on the client, mirrored by server-side checks (since client-side validation can always be bypassed). Validated submissions are stored temporarily in server memory.

![Task 2](screenshots/task2/validation-success.png)

**Run:**
```bash
cd task2
npm install
node server.js
```

---

### Task 3 — Advanced CSS & Responsive Design
A multi-section responsive landing page built with Bootstrap's grid system, custom CSS transitions, hover animations, and a collapsing mobile navbar.

![Task 3](screenshots/task3/responsive-page1.png)
![Task 3](screenshots/task3/responsive-page2.png)
![Task 3](screenshots/task3/responsive-page3.png)

**Run:**
```bash
cd task3
npm install
node server.js
```

---

### Task 4 — Complex Validation & Dynamic DOM Manipulation
A live password-strength meter (scoring length, casing, numbers, symbols) alongside a dynamic task list built entirely through DOM manipulation (`createElement`, `appendChild`), plus hash-based client-side routing between views.

![Task 4](screenshots/task4/password-strength1.png)
![Task 4](screenshots/task4/password-strength2.png)

**Run:**
```bash
cd task4
npm install
node server.js
```

---

### Task 5 — API Integration & Front-End Interaction
A full RESTful CRUD API (Notes app) built with Express, consumed by a vanilla JS frontend using `fetch()`. Covers GET, POST, PUT, and DELETE with proper HTTP status codes.

![Task 5](screenshots/task5/notes-crud.png)

**Run:**
```bash
cd task5
npm install
node server.js
```

---

### Task 6 — Database Integration & User Authentication
Notes are now persisted in **MongoDB Atlas** via Mongoose. Users register/login with passwords hashed using `bcryptjs`, and a JWT is issued on authentication. Every note is scoped to its owner — authorization checks ensure users can only ever access their own data.

![Task 6](screenshots/task6/notes-authentication.png)

**Run:**
```bash
cd task6
npm install
# create a .env file with MONGO_URI, JWT_SECRET, PORT
node server.js
```

---

### Task 7 — Advanced API Usage & External API Integration
Integrates GitHub's real public REST API using Bearer token authentication (the same auth pattern used by OAuth-secured APIs post-handshake). Includes custom rate limiting (`express-rate-limit`) and explicit error handling for 404s, rate limits, and network failures.

![Task 7](screenshots/task7/github-lookup.png)

**Run:**
```bash
cd task7
npm install
# create a .env file with GITHUB_TOKEN, PORT
node server.js
```

---

### Task 8 — Advanced Server-Side Functionality
Demonstrates production server concepts: custom logging middleware, a background job queue (simulating Redis/Bull-style async processing for slow tasks), and server-side caching with TTL expiry — visibly showing cache hits vs. misses and their performance difference.

![Task 8](screenshots/task8/job-and-cache.png)

**Run:**
```bash
cd task8
npm install
node server.js
```

---

## 🔐 Environment Variables

Tasks 6 and 7 require a `.env` file (not committed to this repo for security):

**Task 6:**
```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
PORT=3000
```

**Task 7:**
```
GITHUB_TOKEN=your_github_personal_access_token
PORT=3000
```

---

## 📌 About Cognifyz Technologies

Cognifyz Technologies specializes in data science, AI, ML, and data analytics solutions, and offers training programs across these domains.

🔗 [cognifyz.com](https://www.cognifyz.com)
📧 contact@cognifyz.com

`#cognifyz` `#cognifyzTech` `#cognifyzTechnologies`