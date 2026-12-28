# Issue Tracker

A Kanban board for organizing tasks, tracking progress and
breaking larger tasks into manageable subtasks.

Built with Angular, TypeScript and SCSS.

## Features

- Todo, Doing and Done columns
- Task creation and subtask management
- URL-based board navigation
- Route-driven task dialogs
- Column filtering through query parameters
- Light and dark themes

## Tech stack

- Angular standalone components
- Angular Signals and Router
- Angular CDK
- TypeScript
- SCSS and CSS custom properties
- JSON Server for the demo API

## Getting started

Use Node.js 24 LTS (24.15.0 or newer) and npm.

```bash
git clone https://github.com/Krealf/issue-tracker.git
cd issue-tracker
npm ci
npm run server
```

In a second terminal:

```bash
npm start
```

Open http://localhost:4200. The Angular development server proxies
`/api/*` to the local JSON Server at port 3000.

## Build

```bash
npm run build
```

## Deployment with Coolify

1. Create a Git-based application from this repository and select the desired branch.
2. Select **Docker Compose** as the build pack, base directory `/`,
   and Compose location `/compose.yml`.
3. Configure the domain **only for the frontend** service, e.g.
   `https://issues.krealf.com:80`. The port suffix tells Coolify to route to
   container port 80; the public HTTPS URL uses the normal HTTPS port.
4. Save the configuration and select Deploy. No application environment variables
   are required (DNS and TLS are configured by your server/Coolify as usual).

Nginx serves the Angular build and forwards `/api/*` through the Compose
network to JSON Server. It removes the `/api` prefix. Do not assign a public
domain to the API service or publish its port 3000.

### Local Compose smoke check

```bash
docker compose config
docker compose up -d --build
docker compose ps
docker compose exec -T frontend wget -qO- http://127.0.0.1/api/boards
docker compose down
```

The Compose file does not publish host ports; the test request goes through
Nginx inside the frontend container. In Coolify, verify the site and
`https://issues.krealf.com/api/boards`; also reload a nested Angular route and
confirm demo data survives a redeploy.

## Data persistence and demo limitations

The local development API writes to `db.json`. In Compose, the named volume
`issue-data` stores the API database at `/app/data/db.json`. The first
startup copies the committed demo seed; subsequent starts retain the existing
database. Back up the volume before changing storage or deleting the resource.
Creating a new resource does not automatically migrate existing data.

JSON Server is a demo API, not an authenticated production backend. Public
visitors can modify the shared demo data through `/api/*`. Do not store sensitive
or real user data here.

## Design

Based on the [Kanban task management challenge](https://www.frontendmentor.io/challenges/kanban-task-management-web-app-wgQLt-HlbB)
from Frontend Mentor.
