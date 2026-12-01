
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        COMPOSE_PROJECT_NAME =
            'jenkins-and-doker-compse-3-tier-app-deployment'

        DEPLOY_ENV_FILE =
            '/home/ubuntu/Jenkins-and-Doker-Compse-3-tier-app-Deployment/.env'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Validate Docker Compose') {
            steps {
                sh '''
                    docker compose \
                      --project-name "$COMPOSE_PROJECT_NAME" \
                      --env-file "$DEPLOY_ENV_FILE" \
                      -f "$WORKSPACE/docker-compose.yml" \
                      config --quiet
                '''
            }
        }

        stage('Build Docker Images') {
            steps {
                sh '''
                    docker compose \
                      --project-name "$COMPOSE_PROJECT_NAME" \
                      --env-file "$DEPLOY_ENV_FILE" \
                      -f "$WORKSPACE/docker-compose.yml" \
                      build
                '''
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker compose \
                      --project-name "$COMPOSE_PROJECT_NAME" \
                      --env-file "$DEPLOY_ENV_FILE" \
                      -f "$WORKSPACE/docker-compose.yml" \
                      up -d --no-build
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    set -e

                    for container in taskflow_db taskflow_backend; do
                        echo "Checking $container..."

                        for attempt in $(seq 1 30); do
                            status=$(docker inspect \
                              -f '{{.State.Health.Status}}' "$container")

                            if [ "$status" = "healthy" ]; then
                                break
                            fi

                            if [ "$attempt" -eq 30 ]; then
                                echo "$container failed health check"
                                exit 1
                            fi

                            sleep 5
                        done
                    done

                    curl -fsS http://localhost/ > /dev/null

                    echo "TaskFlow deployment successful!"
                    docker ps
                '''
            }
        }
    }
}

