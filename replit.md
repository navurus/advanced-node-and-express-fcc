# FCC Advanced Node and Express

## Overview
This is a FreeCodeCamp Advanced Node and Express project featuring:
- Real-time chat using Socket.io
- Session management with express-session
- Pug templating engine

Note: MongoDB functionality is currently disabled. The app runs in demo mode.

## Project Structure
```
├── server.js          # Main server entry point
├── auth.js            # Passport authentication strategies
├── connection.js      # MongoDB connection handler
├── routes.js          # Express routes
├── views/pug/         # Pug templates
│   ├── index.pug      # Main login/register page
│   ├── profile.pug    # User profile page
│   └── chat.pug       # Real-time chat page
├── public/            # Static assets
│   ├── client.js      # Client-side JavaScript
│   └── style.css      # Stylesheet
└── freeCodeCamp/      # FCC testing utilities
```

## Environment Variables
- `SESSION_SECRET` - Secret key for session management (already configured)

## Running the Application
The app runs on port 5000 by default. Start with:
```bash
npm start
```

## Features
- Real-time chat with Socket.io
- Demo login/registration forms
- Pug templating

## Recent Changes
- 2025-11-29: Configured for Replit environment
  - Updated server to bind to 0.0.0.0:5000
  - Disabled MongoDB - app runs in demo mode
  - Configured Socket.io for real-time chat
