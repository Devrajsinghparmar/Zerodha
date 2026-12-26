hii i am devraj Singh parmar
Add Jenkins in office 
time in  4:17 now commit


Know time is 11:30pm in 25 Dec I.ll check my jankins pil line work of not 





# Salary Mitra – Project Debugging Summary

## 1. Project Architecture

My project is deployed using three platforms:

| Component | Platform | URL |
|---|---|---|
| Backend API | Render | https://salarymitra.onrender.com |
| Website | Vercel | https://salary-mitra.vercel.app |
| Mobile App | Expo | Expo deployment |

Backend API:
https://salarymitra.onrender.com/api/v1/auth/refresh

## 2. Current Problems

### Problem 1: Website Authentication Failure

The website is not working properly.

When checking the browser:

- Opened website.
- Pressed F12.
- Opened Network → Fetch/XHR.
- Found API requests returning HTTP 401.

Backend error from Render:

```text
POST /api/v1/auth/refresh

Error: Refresh token missing
StatusCode: 401
```

Backend error location:

```text
apps/api/src/modules/auth/auth.service.js
Line 106
```

Controller location:

```text
apps/api/src/modules/auth/auth.controller.js
Line 49
```

### Problem 2: Refresh Token Cookie Missing

We checked Firefox Developer Tools.

Findings:

- Opened Application/Storage → Cookies.
- No cookies were visible for the selected host.
- Checked the login request.
- No cookies were visible for that request.

We have NOT yet confirmed whether the backend sends a Set-Cookie response header or whether Firefox blocks it.

### Problem 3: Mobile and Website Data Synchronization

Mobile application and website are not synchronizing data properly.

Example:

1. Login to mobile app using an email.
2. Add or update information in the mobile application.
3. Login to the website using the same email.
4. Updated information does not appear on the website.

Possible causes:

- Different backend API URLs.
- Different MongoDB databases.
- Authentication/user ID mismatch.
- Missing or invalid access token.
- Frontend data-fetching or caching issue.

These are possibilities, not confirmed causes.

### Problem 4: Mobile Application

Mobile application works sometimes, but not consistently.

We need to investigate:
- API connectivity.
- Token storage.
- Refresh-token implementation.
- Backend responses.
- Data synchronization.

## 3. Important Backend Error

Original Render log:

```text
Error: Refresh token missing

at Module.rotateRefreshToken
(auth.service.js:106)

at refresh
(auth.controller.js:49)

statusCode: 401
```

Request:

```text
POST /api/v1/auth/refresh
```

Origin:

```text
https://salary-mitra.vercel.app
```

Backend:

```text
https://salarymitra.onrender.com
```

## 4. Files That Need Inspection

Please inspect these files before changing anything:

Backend:

```text
apps/api/src/modules/auth/auth.service.js
apps/api/src/modules/auth/auth.controller.js
apps/api/src/modules/auth/auth.routes.js
```

Also inspect:

```text
Backend CORS configuration
Backend cookie configuration
MongoDB connection configuration
```

Frontend:

```text
Axios/API configuration
Login component
Authentication context/store
Refresh-token interceptor
Profile/data fetching logic
```

Mobile:

```text
API configuration
Authentication/token storage
Data fetching logic
```

## 5. What We Need to Fix

Priority 1: Fix web authentication.

Priority 2: Identify why the refresh-token cookie is missing.

Priority 3: Verify CORS and cookie configuration.

Priority 4: Verify that web and mobile use the same Render backend.

Priority 5: Verify that both applications use the same MongoDB database and user records.

Priority 6: Fix mobile-to-web and web-to-mobile data synchronization.

Priority 7: Test all CRUD operations on both platforms.

## 6. Expected Final Architecture

```text
                 SALARY MITRA
                      |
             ┌────────┴────────┐
             |                 |
          WEBSITE           MOBILE APP
          Vercel              Expo
             |                 |
             └────────┬────────┘
                      |
                 RENDER API
                      |
                      |
                  MONGODB
                      |
               Shared User Data
                      |
             Synchronization
```

## 7. Important Instructions

Do not randomly modify authentication code or deployment settings.

First inspect the actual implementation and identify the root cause.

Do not expose passwords, JWT tokens, refresh tokens, MongoDB credentials or secret environment variables.

The goal is to make web and mobile authentication work correctly and ensure that data added through either application is reflected in the other.
