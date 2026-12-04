
pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timeout(time: 20, unit: 'MINUTES')
    }

    triggers {
        // Check GitHub for new commits every 2 minutes
        pollSCM('H/2 * * * *')
    }

    stages {

        stage('Prepare Environment') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'MYSQL_ROOT_PASSWORD',
                        variable: 'MYSQL_ROOT_PASSWORD'
                    ),
                    string(
                        credentialsId: 'MYSQL_PASSWORD',
                        variable: 'MYSQL_PASSWORD'
                    )
                ]) {
                    sh '''
cat > .env <<EOF
MYSQL_ROOT_PASSWORD=$MYSQL_ROOT_PASSWORD
MYSQL_DATABASE=6703014_mydb
MYSQL_USER=u6703014
MYSQL_PASSWORD=$MYSQL_PASSWORD
EOF
'''
                }

                sh 'docker compose config -q'
            }
        }

        stage('Build') {
            steps {
                echo 'Building the Next.js application...'
                sh 'docker compose build web'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application with Docker Compose...'
                sh 'docker compose up -d'
            }
        }

        
        stage('Health Check') {
            steps {
                echo 'Checking deployed application...'

                sh '''
                timeout 120 sh -c '
                    until curl -fsS http://localhost:8083/api/courses;
                    do
                        sleep 3
                    done
                '
                '''
            }
        }

    }

    post {
        success {
            echo 'CI/CD SUCCESS!'
            echo 'Application deployed at http://localhost:8083'
        }

        failure {
            echo 'CI/CD FAILED! Check the console output.'
            sh 'docker compose logs --tail=50 || true'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
