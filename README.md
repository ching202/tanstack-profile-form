# TanStack Profile Form

## Overview

This project demonstrates how to integrate React Hook Form with TanStack Query (React Query) and a Mock REST API powered by JSON Server. The application loads profile data from a local server, allows users to edit their profile information, and updates the server using React Query mutations.

The project showcases modern React patterns for managing client-side form state and server-side data separately while maintaining a responsive and efficient user experience.

## Features

* React Hook Form for form management and validation
* TanStack Query for server-state management
* JSON Server mock REST API
* User profile data fetching with useQuery
* Profile updates using useMutation
* Automatic cache invalidation after successful updates
* Form reset after successful save
* Server-side email conflict validation
* Loading state while fetching profile data
* Save button disabled when no changes have been made
* Email format validation
* Notification preference checkbox

## Technologies Used

* React
* Vite
* React Hook Form
* TanStack Query (React Query)
* JSON Server
* JavaScript
* CSS

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

## Running the Application

Start the JSON Server:

```bash
npm run server
```

Start the React application:

```bash
npm run dev
```

The React application will run at:

```text
http://localhost:5173
```

The mock REST API will run at:

```text
http://localhost:3001/profile
```

## API Structure

```json
{
  "profile": {
    "username": "Kyle",
    "email": "kyle@example.com",
    "bio": "This is my profile bio.",
    "notifications": true
  }
}
```

## Validation Rules

### Username

* Required

### Email

* Required
* Must be a valid email format

### Bio

* Optional

### Notifications

* Optional checkbox

### Server Validation

* Entering `conflict@example.com` simulates a server-side email conflict and displays an error message.

## Test Cases

### Normal Test Cases

1. Load profile information from the JSON Server.
2. Update the username and save successfully.
3. Update the bio and notification preferences and save successfully.

### Edge Test Cases

1. Save button remains disabled when no changes are made.
2. Invalid email format displays validation error.
3. Entering `conflict@example.com` displays a server-side email conflict error.
4. JSON Server unavailable displays loading/error state.

## Learning Outcomes Demonstrated

* Fetching server data using `useQuery`
* Populating React Hook Form using `reset()`
* Updating data with `useMutation`
* Cache invalidation using `queryClient.invalidateQueries()`
* Managing form dirty state with `isDirty`
* Handling server-side validation errors using `setError()`
* Separating client-state from server-state using modern React architecture

## Author

Kyle Kitching
