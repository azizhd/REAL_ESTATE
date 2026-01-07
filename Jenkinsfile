pipeline {
    agent any

    environment {
        DOCKER_COMPOSE_FILE = 'docker-compose.yml'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/azizhd/real_estate.git'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh "docker-compose -f ${DOCKER_COMPOSE_FILE} build"
            }
        }

        stage('Start Containers') {
            steps {
                sh "docker-compose -f ${DOCKER_COMPOSE_FILE} up -d"
            }
        }

        stage('Verify') {
            steps {
                echo 'Frontend should be on http://localhost:5173'
                echo 'Backend should be on http://localhost:5000'
            }
        }
    }

    post {
        always {
            echo 'Pipeline finished'
        }
    }
}
