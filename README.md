<p align="center">
  <img src="https://img.shields.io/badge/Nexora%20Learn-Turn%20Screen%20Time%20Into%20Skill%20Time-00F0FF?style=for-the-badge&logo=shield&logoColor=0A0E1A" alt="Nexora Learn Banner" />
</p>

<h1 align="center">✨ Nexora Learn ✨</h1>
<p align="center"><strong>"Turn Screen Time Into Skill Time."</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/Vite-624996?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-black?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" />
</p>

<p align="center">
  <strong>Nexora Learn</strong> is a premium, gamified, open-source educational platform designed to help people master high-demand technical skills for free. It combines cybersecurity education, core programming courses, interactive quizzes, practice labs, and AI-powered mentorship into one beautifully animated dark-themed cyber portal.
</p>

---

## 🌟 Key Features

*   🚀 **30+ Learning Modules**: Structured courses covering cybersecurity fundamentals, offensive security (pentesting), defensive operations (SOC, cryptography), cloud architecture, governance (GRC), and core programming.
*   💻 **Core Programming Courses**: Full tracks in **Python**, **Java**, **C/C++**, **Go**, and **Rust**—with concepts, code syntax examples, secure coding best practices, and compiler lessons.
*   🤖 **Nexora AI Mentor**: A context-aware chatbot and doubt solver built directly into courses to help you debug errors, write code, and answer questions 24/7.
*   🏆 **Gamified Dashboard**: Earn XP, build up a daily learning streak, and collect rare achievements/badges like the "Elite Hacker" or "Linux Warrior".
*   🎯 **Practice Labs**: Interactive CTFs and lab assignments integrated from TryHackMe, HackTheBox, and PortSwigger Web Security Academy.
*   💼 **Job Preparation Hub**: Complete with cybersecurity role descriptions, behavioral and technical interview questions, resume builder tips, and a live job application tracker.
*   💬 **Community Board**: Share tips, ask for help, show off certificates, and coordinate study sessions.
*   📊 **Community Feedback Hub**: A fully functional, persistent feedback section where users can submit 1-5 star ratings, specify categories, and type up feature suggestions. Includes real-time platform statistics!

---

## 🛠️ Technology Stack

*   **Frontend Library**: [React 19](https://react.dev/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Build Tool**: [Vite](https://vite.dev/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla Glassmorphism
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **State Management**: [Zustand](https://github.com/pmndrs/zustand)
*   **Routing**: [React Router v7 (HashRouter)](https://reactrouter.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Local Development Setup

To run Nexora Learn on your computer, follow these simple steps:

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/YOUR_USERNAME/nexora-learn.git
    cd nexora-learn
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Access the app in your browser at `http://localhost:5173/`.

4.  **Create a Production Build**:
    ```bash
    npm run build
    ```
    The compiled bundle will be outputted to the `dist/` directory.

---

## 🌐 Deploy Live to GitHub Pages for Free!

We have configured Nexora Learn for **instant deployment** using GitHub Pages. The routing is built around `HashRouter` and the asset compiler outputs relative paths, meaning it works under any subfolder path (like `https://your-username.github.io/nexora-learn/`) without further config!

### Option A: Fully Automated Deployment (Recommended)
This repository includes a pre-configured GitHub Actions deployment workflow at `.github/workflows/deploy.yml`. 

1.  Create a new repository named `nexora-learn` on your GitHub account.
2.  Push this codebase to your repository:
    ```bash
    git init
    git add .
    git commit -m "Initial commit of Nexora Learn"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/nexora-learn.git
    git push -u origin main
    ```
3.  Go to your repository settings on GitHub:
    *   Navigate to **Settings** > **Pages**.
    *   Under **Build and deployment** > **Source**, select **GitHub Actions**.
4.  That's it! GitHub will run the workflow automatically. In a minute, your site will be live at `https://YOUR_USERNAME.github.io/nexora-learn/`!

### Option B: Manual Deploy using `gh-pages` Branch
If you prefer to deploy manually without Actions:

1.  Install the `gh-pages` package:
    ```bash
    npm install gh-pages --save-dev
    ```
2.  Add deployment scripts to your `package.json`:
    ```json
    "scripts": {
      "predeploy": "npm run build",
      "deploy": "gh-pages -d dist"
    }
    ```
3.  Deploy from your terminal:
    ```bash
    npm run deploy
    ```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
