// createRepo.js
import { Octokit } from "@octokit/rest";
import dotenv from "dotenv";
import fs from "fs";
import { execSync } from "child_process";

// Load environment variables from .env
dotenv.config();

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

if (!GITHUB_TOKEN) {
  console.error("❌ GITHUB_TOKEN not found in .env");
  process.exit(1);
}

const octokit = new Octokit({ auth: GITHUB_TOKEN });

async function createRepo(repoName) {
  try {
    // 1️⃣ Create a new public repo on GitHub
    const { data } = await octokit.repos.createForAuthenticatedUser({
      name: repoName,
      private: false,
    });
    console.log("✅ Repo created:", data.html_url);

    // 2️⃣ Create a minimal HTML file locally
    fs.writeFileSync("index.html", "<h1>Hello from ds_project1!</h1>");

    // 3️⃣ Initialize local git and push to GitHub
    execSync("git init", { stdio: "inherit" });
    execSync("git add .", { stdio: "inherit" });
    execSync('git commit -m "Initial commit"', { stdio: "inherit" });
    execSync("git branch -M main", { stdio: "inherit" });

    // Add remote using token
    const remoteUrl = data.clone_url.replace(
      "https://",
      `https://${GITHUB_TOKEN}@`
    );
    try {
  execSync("git remote remove origin", { stdio: "inherit" });
} catch (err) {
  // ignore if remote didn't exist
}
execSync(`git remote add origin ${remoteUrl}`, { stdio: "inherit" });

    execSync("git push -u origin main", { stdio: "inherit" });
    console.log("🚀 Code pushed successfully!");
  } catch (err) {
    console.error("❌ Error creating repo:", err.message);
  }
}

// ✅ Call the function with a repo name
createRepo("ds_proj1_${Date.now()}");

