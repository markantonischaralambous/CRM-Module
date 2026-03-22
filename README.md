# CRM Module

A full stack CRM application built with Angular and ASP.NET Core 8.

## Tech Stack

**Frontend:** Angular 19, Angular Material  
**Backend:** ASP.NET Core 8, Entity Framework Core 8, SQLite

## Prerequisites

Make sure you have the following installed:

- [Visual Studio 2022 or 2026](https://visualstudio.microsoft.com/) with the **ASP.NET and web development** workload (includes .NET 8 SDK automatically)
- [.NET 8 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/8.0) — only needed if not using Visual Studio
- [VS Code](https://code.visualstudio.com/)
- [Node.js v18+](https://nodejs.org/)
- [Git](https://git-scm.com/)

After installing Node.js, install the Angular CLI globally by running this in your terminal:
```bash
npm install -g @angular/cli
```

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/markantonischaralambous/CRM-Module.git
cd CRM-Module
```

### 2. Run the API

1. Open the `api` folder in Visual Studio
2. Open **Package Manager Console** (Tools → NuGet Package Manager → Package Manager Console)
3. Run `Update-Database` to create the database
4. Press **F5** to start the API
5. The API will run at `https://localhost:7297`
6. Swagger is available at `https://localhost:7297/swagger`

### 3. Run the Angular app

Open the `client` folder in VS Code and run:
```bash
npm install
ng serve
```

The app will be available at `http://localhost:4200`

## Usage

Once both the API and Angular app are running, navigate to:
```
http://localhost:4200/clients
```

This is the main page of the application.

## Features

- Stats bar showing total, active, pending and inactive client counts
- View, create, edit and delete clients
- Filter clients by status (Active, Pending, Inactive)
- Search clients by name or company
- Inline status update directly from the table
- Assign account managers to clients
- Client detail page
- Form validation
- Confirmation dialogs before deleting
- Loading spinners
- Snackbar notifications for all actions

## Default Data

The database is seeded automatically on first run with:
- 3 account managers
- 10 clients

## Important Notes

- The API is configured to run at `https://localhost:7297`. If your API runs on a different port, update the `apiUrl` in the following files:
  - `client/src/app/services/client.ts`
  - `client/src/app/services/account-manager.service.ts`
- The Angular app is configured to allow requests from `http://localhost:4200`. If your Angular app runs on a different port, update the CORS policy in `api/Program.cs`
