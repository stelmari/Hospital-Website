# Serinio Hospital Website

A static hospital website with separate pages for services, appointments, patients, and contact information.

## Run locally

The project has no package manager or backend server. Start a static file server from the project folder:

```powershell
py -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080). If `py` is not available, try:

```powershell
python -m http.server 8080
```

Stop the server with `Ctrl+C`. Alternatively, open `index.html` with the VS Code Live Server extension. The VS Code launch configuration opens `http://localhost:8080`, so start the server before using it.

## Project structure

```text
.
├── index.html
├── services.html
├── patients.html
├── appointment.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   ├── index.js
│   ├── services.js
│   ├── patients.js
│   ├── appointment.js
│   ├── contact.js
│   └── shared.js
└── .vscode/
    └── launch.json
```

## Patient records

The appointment form creates and edits patient records. The patients page displays the queue and lets you update patient status or delete records. Records are stored in the browser's `localStorage`; there is no backend database or synchronization between browsers. This is a demo project—do not enter real patient or other sensitive information.

`js/shared.js` contains the patient factory and the singleton record store used by the appointment and patients pages.
