# Admin Panel Guide

## Overview

The Admin Panel allows you to manage users, participants, and comments. It is accessible at `/admin`.

## Access Control

Only users with the `ADMIN` role can access the panel. Regular users have the `USER` role.

## How to Access Admin Panel

An admin user is automatically created when you run the database seed.

**Default Admin Credentials:**
-   **Email**: `admin@bigbrother.com`
-   **Password**: `admin123`
-   **Username**: `admin`

1.  Login with these credentials.
2.  Navigate to `/admin`.

### Creating Additional Admins

You can promote other users to Admin status using the Users Management page in the Admin Panel.

## Features

### Users Management (`/admin/users`)
-   **List Users**: View all registered users.
-   **Edit User**: Update name, username, email, profile image (upload), and password.
-   **Promote/Demote**: Toggle users between USER and ADMIN roles.
-   **Delete**: Remove users permanently.

### Participants Management (`/admin/participants`)
-   **List Participants**: View all housemates.
-   **Add Participant**: Create new participants with name and image (upload supported).
-   **Edit**: Update name or image (upload supported).
-   **Delete**: Remove participants (warning: this deletes their votes and comments too).

### Comments Moderation (`/admin/comments`)
-   **View Recent**: See the last 50 comments.
-   **Delete**: Remove inappropriate comments.

## Security

-   All API routes under `/api/admin/*` are protected and require `ADMIN` role.
-   The Admin UI layout checks for `ADMIN` role and redirects unauthorized users.
