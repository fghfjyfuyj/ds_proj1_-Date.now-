# ds_proj1

## Project Summary
This project implements a minimal Node.js application that receives JSON POST requests on `/api-endpoint`, verifies a student secret, and creates a GitHub repository with GitHub Pages enabled. It demonstrates LLM-assisted app generation and automated evaluation.

## Features
- Receives JSON POST requests containing a brief, secret, and evaluation URL.
- Verifies the student secret before processing requests.
- Uses GitHub API to create a repository and push generated app code.
- Supports multiple rounds of updates (`round=1`, `round=2`).
- GitHub Pages deployment for hosted app preview.
- Generates minimal app dynamically based on task brief and attachments.

## Setup

1. **Clone the repository**

```bash
git clone https://github.com/fghfjyfuyj/ds_proj1.git
cd ds_proj1
Install dependencies

bash
Copy code
npm install
Configure secrets

Create a .env file in the root:

env
Copy code
GITHUB_TOKEN=your_github_personal_access_token
STUDENT_SECRET=your_secret_here
⚠️ Do not commit .env to GitHub.

Run the server

bash
Copy code
node index.js
The server will run on http://localhost:3000 (or your deployed Render URL).

Usage
Endpoint: /api-endpoint

Method: POST

Content-Type: application/json

Sample payload:

json
Copy code
{
  "email": "student@example.com",
  "secret": "happysad",
  "task": "captcha-solver-001",
  "round": 1,
  "nonce": "ab12-34cd",
  "brief": "Create a captcha solver...",
  "checks": ["Repo has MIT license"],
  "evaluation_url": "https://example.com/notify"
}
If the secret is valid, the server responds:

json
Copy code
{ "status": "accepted" }
Code Explanation
index.js → Main server handling POST requests.

createrepo.js → Utility to create a new GitHub repo and push minimal app code.

index.html → Minimal front-end for GitHub Pages.

.gitignore → Ensures secrets and node_modules are not pushed.

.env → Stores GitHub token and student secret (local only).

License
This project is licensed under the MIT License.
