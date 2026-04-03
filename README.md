# FinFlow - Finance Dashboard UI

A clean, responsive, and interactive frontend finance dashboard built for a Frontend Developer Intern assessment.

## 🚀 Overview of Approach
My goal for this project was to create an intuitive, user-friendly interface that prioritizes readability and ease of use. I chose **React** for its modular component architecture and **Tailwind CSS** for rapid, consistent, and responsive styling. State management is handled cleanly via React's native `useState`, demonstrating effective prop drilling and lifting state where necessary without over-engineering the application.

## ✨ Key Features
* **Dashboard Summary:** High-level metrics for Total Balance, Income, and Expenses.
* **Data Visualization:** Interactive line charts (Balance Trend) and pie charts (Spending Breakdown) powered by Recharts.
* **Transaction Management:** A dynamic list of recent transactions featuring real-time text filtering.
* **Role-Based UI:** Simulated RBAC. Toggle between "Viewer" (read-only) and "Admin" (can simulate adding new transactions).
* **Actionable Insights:** Automated text-based insights analyzing spending habits.
* **Responsive Design:** Fully fluid layout that adapts seamlessly from mobile to desktop viewports.

## 🛠️ Tech Stack
* **Framework:** React.js
* **Styling:** Tailwind CSS (v3)
* **Icons:** Lucide React
* **Charts:** Recharts

## 💻 Setup Instructions

To run this project locally on your machine, follow these steps:

1. **Clone the repository**
   ```bash
   git clone: [Github](https://github.com/shishupalsahu/FinFlow)
   cd finflow
   npm install
   npm start