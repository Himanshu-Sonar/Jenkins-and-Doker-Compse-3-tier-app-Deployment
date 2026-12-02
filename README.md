# TaskFlow – Automated Three-Tier Deployment 🚀

An automated CI/CD deployment project using **Jenkins, Docker, Docker Compose, GitHub Webhooks, and AWS EC2**.

## 🏗️ Architecture

**Developer → GitHub → Webhook → Jenkins → Docker Compose → AWS EC2**

The application consists of:

- **Frontend:** React + Vite + NGINX
- **Backend:** Django REST Framework
- **Database:** MySQL 8.4

## 🛠️ Tech Stack

- AWS EC2 (Ubuntu)
- Jenkins CI/CD
- Docker & Docker Compose
- Git & GitHub
- GitHub Webhooks
- React, Django REST Framework, MySQL
- Linux & Bash

## ⚙️ CI/CD Pipeline

The Jenkins pipeline automates five stages:

1. Checkout source code from GitHub.
2. Validate Docker Compose configuration.
3. Build Docker images.
4. Deploy the application using Docker Compose.
5. Verify application and database health.

**Automatic Trigger:** GitHub Webhooks trigger Jenkins whenever code is pushed to the `main` branch.

## ✅ Project Results

- Successfully deployed the three-tier application on AWS EC2.
- Automated Docker image building and application deployment.
- Configured persistent MySQL storage using Docker volumes.
- Implemented container health checks.
- Successfully tested automatic webhook-triggered deployment.
- Achieved a successful Jenkins pipeline execution in approximately 35 seconds.

## 🚀 Run Locally

```bash
git clone https://github.com/Himanshu-Sonar/Jenkins-and-Doker-Compse-3-tier-app-Deployment.git

cd Jenkins-and-Doker-Compse-3-tier-app-Deployment

cp .env.example .env

# Configure environment variables in .env

docker compose up -d --build
```

Access the application at:

`http://localhost`

## 📄 Documentation

Complete project documentation, including architecture, implementation steps, Jenkinsfile, screenshots, testing, and troubleshooting:

[`TaskFlow Complete DevOps Documentation`](TaskFlow_Complete_DevOps_CI_CD_Project_Documentation.pdf)

## 👨‍💻 Author

**Himanshu Sonar**

[GitHub Profile](https://github.com/Himanshu-Sonar)

---

*Built to demonstrate practical Cloud and DevOps engineering skills through automated CI/CD deployment.*
