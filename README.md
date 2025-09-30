# Nexinx webui

Nexinx WebUI is a modern frontend interface designed to interact with a backend system that communicates via MQTT and ultimately controls ePaper devices. It provides a modular and intuitive dashboard for managing infrastructure components such as racks, nodes, stations, and more

WebUI → Backend API → MQTT Broker → ePaper Devices

WebUI: Built for usability and control, offering real-time interaction and configuration.

Backend: Handles business logic and MQTT communication.

MQTT: Lightweight messaging protocol for device communication.

ePaper: Final display endpoint for visual data.



## Installation Instructions


**Step 1:**  

Download node modules using following command:
```
npm install
```

**Step 2:**  
Run ui using following command:

```
npm run dev
```
The application will start on http://localhost:5173/

## Features of UI Modules

The interface includes some the following key components:

* Dashboard:	Overview of system status and key metrics
* Rack:	Visual and logical representation of hardware racks
* Node:	Individual device or unit management
* Template:	Predefined layouts or configurations for ePaper screens
* Station:	Grouping of nodes or physical locations
* User:	User account management and access control
* Role:	Role-based permission system
* Setting:	System-wide configuration option

## Routing to localhost development
root directory -> vite.config.js must set

**Step 1: Add this to frontend**

```
  server: {
    // port:5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false
      }
    }
  },
```
**Step 2: Add this to backend**
```
quarkus.http.cors.origins=${CORS_ORIGINS:http://localhost:5173}
```

**Step 3: Must enableMock: false**
src/configs/app.config.js

```
const appConfig = {
    apiPrefix: '/api/v1',
    authenticatedEntryPath: '/home',
    unAuthenticatedEntryPath: '/sign-in',
    locale: 'en',
    accessTokenPersistStrategy: 'cookies',
    enableMock: false,
    activeNavTranslation: false,
}
```

**How it works:**

1. In browser network request will be http://localhost:5173/api/v1/...  

2. vite.js internal route traffic to http://localhost:8080/api/v1/.... 

Do not confuse what browser send. Vite proxy will handle this task







