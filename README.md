# AEC Nexus

Piattaforma web per la distribuzione di software desktop dedicato al settore **AEC** (Architecture, Engineering, Construction).

## Cosa fa

- **Portale download**: gli utenti possono scaricare software (.exe) per architettura, edilizia, geometria e costruzioni.
- **Gestione versioni**: ogni software ha versioni multiple; le GitHub Actions aggiornano i pacchetti quando vengono pubblicati nuovi rilasci.
- **Aggiornamenti automatici**: le app desktop chiamano `/api/updates/check` per verificare nuove versioni disponibili.
- **Heartbeat & monitoring**: ogni app desktop invia un heartbeat periodico per tracciare i dispositivi online.
- **Feedback**: gli utenti delle app possono inviare feedback (bug, richieste, commenti).

## Stack

- **Next.js 16** (App Router)
- **Prisma** + SQLite
- **Tailwind CSS 4**
- **TypeScript**

## Quick Start

```bash
npm install
npx prisma migrate dev
npm run seed
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

### Credenziali Admin

- **Email:** `admin@aecnexus.com`
- **Password:** `admin123`

## API per App Desktop

```bash
# Heartbeat (ogni 1-2 min)
POST /api/heartbeat
{ "appSlug": "share-parsing", "deviceId": "unique-id", "hostname": "PC-USER", "version": "1.0.0", "os": "Windows 11" }

# Feedback
POST /api/feedback
{ "appSlug": "share-parsing", "message": "Ottima app!", "type": "general" }

# Check aggiornamenti
GET /api/updates/check?appSlug=share-parsing&version=1.0.0
```

## Struttura

```
src/app/           → Pagine Next.js (App Router)
src/app/api/       → API routes
src/components/    → Componenti UI riutilizzabili
src/lib/           → Prisma client, auth, utilities
prisma/            → Schema DB e migrazioni
public/uploads/    → File .exe caricati
```
