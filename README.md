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

## Getting started

```bash
git clone https://github.com/Krealf/issue-tracker.git
cd issue-tracker
npm ci
npm start
```

## Build

```bash
npm run build
```

## Data persistence

Tasks are currently stored in memory. Refreshing the page
restores the initial dataset.

## Design

Based on the [Kanban task management challenge](https://www.frontendmentor.io/challenges/kanban-task-management-web-app-wgQLt-HlbB)
from Frontend Mentor.
