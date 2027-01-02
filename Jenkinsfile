// Jenkinsfile
// Beginner-friendly Declarative Jenkins Pipeline for Windows

/*
Pipeline Stages (what this file does from top to bottom):
1. Checkout:                    Downloads your latest code from GitHub.
2. Install Dependencies:        Installs project packages using "npm ci".
3. Install Playwright Browsers: Installs the selected browser (Chromium).
4. Run Playwright Tests:        Clears old results and runs the selected test suite.
5. Post Actions:                Saves HTML report, builds Allure report, emails you
                                the build status with links, and cleans up temp results.
6. Parameters:                  Lets you pick the test suite, browser, and headless mode.
*/

pipeline {
    // Run in a clean folder outside C:\Windows\system32 to avoid Node/Playwright
    // path-casing issues (e.g., system32 vs System32 loading duplicate modules)
    agent {
        node {
            label ''
            customWorkspace 'C:\\jenkins-workspace\\pwdemos-playwright'
        }
    }

    // Use the Git tool configured in Manage Jenkins -> Tools
    tools {
        git 'Default'
    }

    // Add timestamps to every line in the Jenkins Console Output
    options {
        timestamps()
    }

    // Dropdowns / checkboxes shown when you click "Build with Parameters"
    parameters {
        // Choose which tests to run
        choice(
            name: 'TEST_SUITE',
            choices: [
                'practice-workflow',
                'api-scripts',
                'interview-scripts',
                'all'
            ],
            description: 'Select which Playwright test suite to run'
        )

        // Choose which browser to run on (currently only chromium is enabled in playwright.config.ts)
        choice(
            name: 'BROWSER',
            choices: ['chromium'],
            description: 'Select browser (uncomment firefox/webkit in playwright.config.ts to add more)'
        )

        // Checked = run hidden in background (recommended for Jenkins)
        booleanParam(
            name: 'HEADLESS',
            defaultValue: true,
            description: 'Run tests in headless mode (no visible browser window)'
        )
    }

    // Pipeline steps run in order from top to bottom
    stages {
        // Stage 1: Pull your code from the GitHub repository configured in the Jenkins job
        stage('Checkout') {
            steps {
                echo 'Stage 1: Checking out code from GitHub...'
                checkout scm
            }
        }

        // Stage 2: Install exact package versions from package-lock.json
        stage('Install Dependencies') {
            steps {
                echo 'Stage 2: Installing npm packages...'
                bat 'npm ci'
            }
        }

        // Stage 3: Install the selected Playwright browser
        stage('Install Playwright Browsers') {
            steps {
                echo "Stage 3: Installing Playwright browser (${params.BROWSER})..."
                bat "npx playwright install ${params.BROWSER}"
            }
        }

        // Stage 4: Run the chosen Playwright tests
        stage('Run Playwright Tests') {
            steps {
                script {
                    echo "Stage 4: Running suite '${params.TEST_SUITE}' on '${params.BROWSER}'..."

                    // Pick the matching test folder or file for the selected suite
                    def target = ''
                    if (params.TEST_SUITE == 'practice-workflow') {
                        target = 'tests/interview-scripts/practice-workflow.spec.ts'
                    } else if (params.TEST_SUITE == 'api-scripts') {
                        target = 'tests/api-scripts'
                    } else if (params.TEST_SUITE == 'interview-scripts') {
                        target = 'tests/interview-scripts'
                    }

                    // Add --headed only if the user unchecked HEADLESS
                    def modeFlag = params.HEADLESS ? '' : '--headed'

                    // Remove old Allure results so previous runs do not mix into this build
                    bat 'if exist allure-results rmdir /s /q allure-results'

                    // Run Playwright and generate both HTML report and allure-results/
                    bat "npx playwright test ${target} --project=${params.BROWSER} ${modeFlag}"
                }
            }
        }
    }

    // Actions that run AFTER the stages finish
    post {
        // Runs whether tests passed OR failed
        always {
            echo 'Post Action: Saving Playwright HTML report...'
            archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true

            echo 'Post Action: Publishing Allure Report...'
            allure(
                includeProperties: false,
                jdk: '',
                results: [[path: 'allure-results']]
            )

            echo 'Post Action: Cleaning up temporary allure-results folder...'
            bat 'if exist allure-results rmdir /s /q allure-results'

            echo 'Post Action: Sending email notification...'
            emailext(
                to: 'yunuspathan143@gmail.com',
                subject: "Jenkins Build ${currentBuild.currentResult}: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                mimeType: 'text/html',
                body: """
                    <h2>Playwright Jenkins Build ${currentBuild.currentResult}</h2>
                    <p><b>Job:</b> ${env.JOB_NAME}</p>
                    <p><b>Build #:</b> ${env.BUILD_NUMBER}</p>
                    <p><b>Test Suite:</b> ${params.TEST_SUITE}</p>
                    <p><b>Browser:</b> ${params.BROWSER}</p>
                    <p><b>Headless:</b> ${params.HEADLESS}</p>
                    <hr/>
                    <p>
                        <a href="${env.BUILD_URL}">View Build</a> |
                        <a href="${env.BUILD_URL}console">Console Output</a> |
                        <a href="${env.BUILD_URL}allure">Allure Report</a>
                    </p>
                """
            )
        }

        success {
            echo 'All selected Playwright tests PASSED!'
        }

        failure {
            echo 'Build FAILED. Check Console Output, HTML report, or Allure Report for details.'
        }
    }
}
