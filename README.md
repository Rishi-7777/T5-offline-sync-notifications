# Task T5 — Offline-First Storage, Notifications & Sync

Implemented offline-first persistence using `AsyncStorage` (`CACHE_KEYS`), `NetInfo` connectivity monitoring with an offline/sync status banner, and `SYNC_QUEUE` + `flushSyncQueue()` to replay queued task toggles, lesson completions, and attendance updates into Firebase Firestore when connectivity returns. Integrated `expo-notifications` for local status alerts.
