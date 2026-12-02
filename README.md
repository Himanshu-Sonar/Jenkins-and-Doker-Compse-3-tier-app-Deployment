# TaskFlow – Automated Three-Tier Deployment 🚀

An end-to-end Cloud & DevOps project demonstrating automated CI/CD deployment of a three-tier web application using **AWS EC2, Jenkins, Docker, Docker Compose, and GitHub Webhooks**.

## 🏗️ Architecture

**Developer → GitHub → GitHub Webhook → Jenkins → Docker Compose → AWS EC2**

![TaskFlow Architecture](docs/architecture-diagram.png)

## 💻 Application Architecture

| Tier | Technology | Responsibility |
|---|---|---|
| Frontend | React + Vite + NGINX | User interface |
| Backend | Django REST Framework | API and application logic |
| Database | MySQL 8.4 | Persistent application data |

## 🛠️ Tech Stack

- **Cloud:** AWS EC2
- **OS:** Ubuntu Linux
- **CI/CD:** Jenkins
- **Containerization:** Docker
- **Container Management:** Docker Compose
- **Version Control:** Git & GitHub
- **Automation Trigger:** GitHub Webhooks
- **Frontend:** React, Vite, NGINX
- **Backend:** Django REST Framework, Python
- **Database:** MySQL 8.4
- **Scripting:** Bash

## ⚙️ CI/CD Pipeline

GitHub Webhooks automatically trigger Jenkins whenever code is pushed to the `main` branch.

The Jenkins pipeline contains five stages:

1. **Checkout:** Retrieves the latest source code from GitHub.
2. **Validate:** Validates the Docker Compose configuration.
3. **Build:** Builds the frontend and backend Docker images.
4. **Deploy:** Deploys the application using Docker Compose.
5. **Verify:** Checks database and backend health and verifies frontend availability.

## 📸 Project Screenshots

Add your actual screenshots in the `docs/` directory.

### Application Dashboard
![TaskFlow Application](docs/taskflow-dashboard.png)

### Jenkins CI/CD Pipeline
![Jenkins Pipeline](docs/jenkins-pipeline.png)

## 🚀 Run Locally

### Prerequisites
- Docker
- Docker Compose
- Git

### Installation

```bash
git clone https://github.com/Himanshu-Sonar/Jenkins-and-Doker-Compse-3-tier-app-Deployment.git

cd Jenkins-and-Doker-Compse-3-tier-app-Deployment

cp .env.example .env
```

Configure the required environment variables in `.env`, then run:

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

Access the application:

**http://localhost**

## 📁 Project Structure

```text
TaskFlow/
├── backend/
├── docker-compose.yml
├── Jenkinsfile
├── .env.example
├── .gitignore
├── package.json
└── docs/
    ├── architecture-diagram.png
    ├── taskflow-dashboard.png
    ├── jenkins-pipeline.png
    └── TaskFlow_Complete_DevOps_CI_CD_Project_Documentation.pdf
```

## ✅ Project Results

- Successfully deployed a three-tier application on AWS EC2.
- Automated Docker image building and deployment through Jenkins.
- Integrated GitHub Webhooks for automatic pipeline triggering.
- Configured persistent MySQL storage using Docker volumes.
- Implemented Docker container health checks.
- Successfully executed all five Jenkins pipeline stages.

## 📄 Documentation

[View Complete Project Documentation](https://drive.google.com/file/d/1fTvMPvZ3qikYV3k_jdqhmixoe52TSzsC/view?usp=sharing)

## 👨‍💻 Author

**Himanshu Sonar**

[GitHub Profile](https://github.com/Himanshu-Sonar)

---

*Built to demonstrate practical Cloud and DevOps engineering skills through automated CI/CD deployment.*
