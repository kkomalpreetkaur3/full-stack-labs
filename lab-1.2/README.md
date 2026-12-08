# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

# Lab 5.2 – Documentation

## What change you want(ed) to make in your application
For Lab 5.2, I wanted to improve how my application retrieves and manages data from the backend. Previously, my application used React's useEffect and useState hooks to fetch employee and organization information. I integrated TanStack Query to handle these requests and manage the data more efficiently. I updated the Employee and Organization components to use useQuery for fetching and caching data. I also used the query client to update cached data when a new employee or organization role is created.

## What tool or tools you've made use of to make this change
I used TanStack Query, also known as React Query, to implement this change. I installed the @tanstack/react-query package using npm. I configured QueryClient and QueryClientProvider in the application's main.tsx file so that the components could access TanStack Query. I used the useQuery hook to retrieve employee and organization data and useQueryClient to update cached data after creating new records. I kept my existing React, TypeScript, Express backend, and Clerk authentication setup.

## How this change affects the user experience
This change improves how the application handles data displayed to users. Employee and organization information is now managed through TanStack Query, which provides caching and helps avoid unnecessary repeated requests. When a user creates a new employee or organization role, the application updates the cached data so the new record appears without requiring a manual page refresh. The existing login and logout functionality also remains available. Overall, the application provides a smoother experience when viewing and adding employee and organization information.

## How this change affects your understanding, or conceptualization, of the app.
Working on this integration helped me understand the difference between managing local component state and managing data that comes from a backend server. I learned that React's useState and useEffect can handle basic data fetching, but TanStack Query provides additional functionality for server-state management, including caching. I also learned how QueryClientProvider, useQuery, and useQueryClient work together. This helped me better understand how the frontend communicates with the backend and how data can be managed across different components.