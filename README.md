# LambQL Starter Functions

This repository serves as a starting point for building serverless functions using the LambForge platform. It provides a monorepo structure for managing multiple functions and shared packages.

## Prerequisites

- [NVM](https://github.com/nvm-sh/nvm)
- Node.js 24 (LTS version recommended)
- Yarn
- [GCLI](https://github.com/Stradivario/gapi/tree/master/packages/gcli) (Integrated in the repository)

## Installation

1.  **Install Dependencies**:
    Use `yarn` to install the project dependencies. **Do not use `npm install`.**

    ```bash
    yarn install
    ```

2.  **Bootstrap Packages**:
    Link dependencies and set up the monorepo structure.

    ```bash
    npm run bootstrap
    ```

## Deployment

The project uses `gcli` for managing functions and environments. Ensure you are logged in via `gcli login` before proceeding.

### Deploying Functions

Navigate to the specific function's directory within `packages/` to deploy or update it.

```bash
cd packages/my-function
```

- **Create**: `gcli lambda:create`
- **Update**: `gcli lambda:update`
- **Delete**: `gcli lambda:delete`

These commands effectively use the configuration files (like `lambforge.yaml` or `spec.yaml`) present in the function's directory.

### Managing Environments

Environments are managed from the **root** of the repository.

- **Create Environment**: `gcli environment:create`
- **Update Environment**: `gcli environment:update`
- **Delete Environment**: `gcli environment:delete`

## Documentation

For detailed information on `gcli` commands, configuration options, and platform features, please refer to the official documentation:

[GCLI Documentation](https://github.com/Stradivario/gapi/tree/master/packages/gcli)
