# Local Community Event Portal

A complete modern event management portal project designed for a portfolio, technical interview showcase, and academic mini project.

## Project Overview

The Local Community Event Portal is a responsive web application that enables residents to browse upcoming community events, filter by category and city, register for sessions, submit feedback, and access event resources. The project includes a MySQL 8.0 database schema with normalized tables, indexes, views, stored procedures, and trigger-based integrity checks.

## Features

- Browse upcoming community events with search, category, and city filters.
- Register for events using a responsive registration form.
- Submit feedback with character count validation.
- Save preferred event category and city using local storage.
- Auto-load saved preferences and session-based user data.
- Find nearby events using browser geolocation.
- Event gallery with image carousel, session table, and cards.
- Modal event details with session and speaker information.
- Video readiness notification and unsaved changes warning.
- Bootstrap 5 responsive layout with cards, tables, forms, accordion, and modal.

## Technology Stack

- Frontend: HTML5, CSS3, JavaScript (ES6+), Bootstrap 5
- Database: MySQL 8.0, ANSI SQL
- Tools: VS Code, Git, GitHub

## Folder Structure

- `index.html` – main portal page
- `css/styles.css` – custom responsive styling and animations
- `js/app.js` – UI logic, event filtering, registration, geolocation, and storage
- `data/events.json` – event data simulating API-loaded JSON
- `sql/schema.sql` – MySQL database schema definitions
- `sql/sample-data.sql` – realistic seed data for events, users, registrations, feedback, and resources
- `sql/advanced.sql` – views, stored procedures, triggers, and audit log definitions
- `sql/queries.sql` – optimized SQL queries with explanations for reporting and analysis
- `.gitignore` – workspace and system exclusions

## Database Design

The schema follows normalized, relational principles with separate tables for `users`, `organizers`, `events`, `sessions`, `registrations`, `feedback`, and `resources`.

### ER Diagram Description

- `users` register for `events` via `registrations`.
- `events` are organized by `organizers`.
- Each `event` can have multiple `sessions` and `resources`.
- `feedback` is connected to both `users` and `events`.
- `feedback_audit` stores an audit trail for submitted feedback.

## Setup Instructions

### Frontend Preview

1. Open this folder in VS Code.
2. Use the Live Server extension or any local HTTP server.
3. Open `index.html` in a browser.
4. Interact with event filters, registration, gallery, feedback, and geolocation.

> Note: The app fetches `data/events.json`, so a local server is recommended for browser compatibility.

### GitHub Deployment

To prepare this project for GitHub:

1. Initialize a repository in the project root if needed: `git init`
2. Add the files: `git add .`
3. Commit your changes: `git commit -m "Initial Local Community Event Portal commit"`
4. Create a remote repository on GitHub and add the remote URL:
   `git remote add origin https://github.com/<your-username>/<repo-name>.git`
5. Push to GitHub: `git push -u origin main`

A GitHub Actions workflow is included under `.github/workflows/validate.yml` to validate the front-end JavaScript on push.

### Database Setup

1. Open MySQL Workbench or another MySQL client.
2. Run `sql/schema.sql` to create the database and tables.
3. Run `sql/sample-data.sql` to insert sample data.
4. Run `sql/advanced.sql` to create views, stored procedures, triggers, and audit tables.

### SQL Query Exploration

The `sql/queries.sql` file includes 26 optimized queries for event analytics, engagement, feedback, and registration trends. Each query includes an explanation, joins used, aggregate functions, and expected output structure.

## SQL Query Examples

- **User Upcoming Events** – returns registered users and future events.
- **Top Rated Events** – shows events with the highest average feedback ratings.
- **Peak Session Hours** – identifies the busiest times for event sessions.
- **Most Active Cities** – ranks cities by scheduled community events.

## Portfolio and Interview Readiness

This project demonstrates:

- Semantic HTML with `header`, `nav`, `main`, `section`, `article`, `aside`, and `footer`.
- Modern JavaScript with `let`, `const`, classes, async/await, Promises, closures, and DOM APIs.
- Responsive CSS using flexbox, CSS Grid, media queries, gradients, and animations.
- Bootstrap 5 component usage with navbar, cards, accordion, modal, tables, and forms.
- MySQL best practices with primary keys, foreign keys, indexes, views, stored procedures, and triggers.

## Future Enhancements

- Add a backend API with Node.js, PHP, or Java for persistent data storage.
- Implement authentication for residents and organizers.
- Add event image uploads and user profile pages.
- Build reporting dashboards for admin users.

## Notes

This project is intentionally built for demonstration in academic, interview, and GitHub portfolio contexts, showing full-stack design principles with a strong focus on clean code and usability.
