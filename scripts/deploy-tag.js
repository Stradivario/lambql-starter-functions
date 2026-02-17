/* eslint-disable @typescript-eslint/no-var-requires */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function runCommand(command, cwd = process.cwd()) {
  console.log(`${colors.cyan}> ${command}${colors.reset}`);
  try {
    execSync(command, { stdio: 'inherit', cwd });
  } catch (error) {
    console.error(`${colors.red}Command failed: ${command}${colors.reset}`);
    process.exit(1);
  }
}

async function main() {
  const tagName = process.argv[2];
  if (!tagName) {
    console.error(`${colors.red}Error: No tag name provided.${colors.reset}`);
    console.log(`Usage: node scripts/deploy-tag.js <tag-name>`);
    process.exit(1);
  }

  console.log(
    `${colors.blue}Starting deployment for tag: ${tagName}${colors.reset}`,
  );

  // 1. Parse Tag to get Package Name and Version
  // Tags are usually formatted as: packageName@version (e.g., generate-invoice@0.0.3)
  // or sometimes just v1.0.0 for single repos, but lerna independent uses package@version
  const lastAt = tagName.lastIndexOf('@');
  if (lastAt === -1) {
    console.error(
      `${colors.red}Error: Invalid tag format. Expected package@version.${colors.reset}`,
    );
    process.exit(1);
  }

  const packageName = tagName.substring(0, lastAt);
  const version = tagName.substring(lastAt + 1);

  console.log(`Package: ${colors.green}${packageName}${colors.reset}`);
  console.log(`Version: ${colors.green}${version}${colors.reset}`);

  // 2. Find the Package Directory
  // We scan packages/ to find the directory that contains package.json with this name
  console.log(`${colors.blue}Locating package directory...${colors.reset}`);

  const packagesDir = path.resolve(__dirname, '../packages');
  const entries = fs.readdirSync(packagesDir, { withFileTypes: true });

  let targetPackagePath = null;

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const pkgJsonPath = path.join(packagesDir, entry.name, 'package.json');
      if (fs.existsSync(pkgJsonPath)) {
        try {
          const pkgJson = require(pkgJsonPath);
          if (pkgJson.name === packageName) {
            targetPackagePath = path.join(packagesDir, entry.name);
            break;
          }
        } catch (e) {
          // ignore invalid json
        }
      }
    }
  }

  if (!targetPackagePath) {
    console.error(
      `${colors.red}Error: Could not find package.json with name "${packageName}" in packages/ directory.${colors.reset}`,
    );
    process.exit(1);
  }

  console.log(`Found package at: ${targetPackagePath}`);

  // 4. Deploy
  console.log(`${colors.blue}\nDeploying ${packageName}...${colors.reset}`);

  const packageJsonPath = path.join(targetPackagePath, 'package.json');
  const pkgJson = require(packageJsonPath);

  if (pkgJson.scripts && pkgJson.scripts.deploy) {
    runCommand('npm run build', targetPackagePath);
    runCommand('npm run deploy', targetPackagePath);
    console.log(
      `${colors.green}\nDeployment of ${packageName} completed successfully!${colors.reset}`,
    );
  } else {
    console.log(
      `${colors.yellow}Skipping deployment: No 'deploy' script found in package.json${colors.reset}`,
    );
  }
}

main();
