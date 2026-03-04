# Study Assistant CLI 🎓

<div align="center">

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)](https://github.com/Divyapahuja31/Study-Assistant-CLI)

**A powerful, terminal-based study companion to help students manage tasks, stay motivated, and access helpful utilities without leaving the command line.**

[Report Bug](https://github.com/Divyapahuja31/Study-Assistant-CLI/issues) · [Request Feature](https://github.com/Divyapahuja31/Study-Assistant-CLI/issues)

</div>

---

## 🌟 Features

| Category | Features |
| :--- | :--- |
|  **Task Management** | Add, list, complete, and delete study tasks with ease. |
|  **Study Timer** | Integrated Pomodoro-style timer with a live countdown. |
|  **Weather** | Real-time weather conditions for any city worldwide. |
|  **GitHub Stats** | Instant access to GitHub user profiles and developer stats. |
|  **Motivation** | Daily dose of inspiration with random quotes and funny jokes. |
|  **Clean Architecture**| Built using OOP principles for a robust and modular codebase. |

---

## 🚀 Installation

### Prerequisites
*   **Node.js** (v16+)
*   **npm**

### Steps

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Divyapahuja31/Study-Assistant-CLI.git
    cd Study-Assistant-CLI
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env` file in the root directory and add your API keys.
    *(Get a free key at [OpenWeatherMap](https://openweathermap.org/api))*
    ```env
    OPENWEATHER_API_KEY=your_key_here
    ```

4.  **Build the project**
    ```bash
    npm run build
    ```

5.  **Link the CLI** (to use the `study` command globally)
    ```bash
    npm link
    ```

---

## 🛠️ Usage

### 📋 Task Management
```bash
study add "Complete DSA assignment"  # Add a new task
study list                          # List all tasks
study done 1                        # Mark task ID 1 as completed
study delete 1                      # Delete a task
study clear                         # Clear all tasks
```

### 🧠 Utilities & Focus
```bash
study quote           # Get a motivational quote (alias: study motivation)
study joke            # Get a random joke
study fact            # Get a random useless fact
study timer 25        # Start a 25-minute study timer
```

### 🌐 Info Services
```bash
study weather Pune            # Get current weather for a city
study github Divyapahuja31    # Get GitHub stats for a user
```

### 🆘 Help & Version
*   **Help**: `study help`
*   **Version**: `study --version`

---

## 📂 Project Structure

```text
study-assistant-cli
│
├── src
│   ├── commands    # Commander.js command handlers
│   ├── services    # Business logic & API interactions
│   ├── utils       # Shared utilities (Logger, Validator, Timer)
│   ├── classes     # Base classes (ApiClient)
│   ├── data        # Local JSON storage
│   ├── config      # Environment configuration
│   └── index.ts    # CLI entry point
│
├── dist            # Compiled JavaScript
├── package.json
├── tsconfig.json
└── README.md
```

---

## � API Keys Setup

*   **OpenWeatherMap**: Sign up at [openweathermap.org](https://openweathermap.org/api) to get a free API key for the `weather` command.
*   **GitHub**: Public stats don't require a token, but you can add one in the config for higher rate limits.

---

## 📜 License

This project is licensed under the **ISC License**.

---
<p align="center">
  Built with ❤️ by <a href="https://github.com/Divyapahuja31">Divyapahuja31</a>
</p>
