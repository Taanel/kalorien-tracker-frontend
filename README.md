# Kalorien-Tracker – Frontend

Frontend des Kalorien-Trackers, einer Webanwendung, mit der Nutzer Gerichte
mit ihren Kalorien erfassen und einen Überblick über ihre tägliche
Kalorienaufnahme behalten können.

Gebaut mit Vue 3, TypeScript und Vite.

Zugehöriges Backend (Spring Boot): https://github.com/Taanel/kalorien-tracker-backend

## Team
- Benjamin Voigt
- Thanh Lindemann

## Live auf Render

- Frontend: https://kalorien-tracker-frontend-z76n.onrender.com
- Backend-API: https://kalorien-tracker-backend-45tu.onrender.com/gerichte

Hinweis: Render (kostenlos) schläft nach einer Pause ein, der erste Aufruf kann bis zu 1 Minute dauern.

## Aktueller Stand (Milestone 4)
- `GerichtFormular`: Formular für Name und Kalorien, speichert ein neues Gericht per `POST /gerichte` im Backend
  (das Backend legt es in der PostgreSQL-Datenbank ab)
- `GerichtListe`: lädt alle Gerichte per `GET /gerichte` aus dem Backend und zeigt sie mit `v-for` an
  (mit Ladetext und Fehlermeldung, nach dem Speichern wird die Liste neu geladen)
- Die Backend-Adresse steht in `.env.development` (lokal) und `.env.production` (Render)

## Starten

```bash
npm install
npm run dev
```

Danach im Browser http://localhost:5173 öffnen.