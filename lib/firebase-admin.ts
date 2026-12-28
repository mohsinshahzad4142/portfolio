import "server-only";

import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import type { Auth } from "firebase-admin/auth";
import { getAuth } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";
import { getFirestore } from "firebase-admin/firestore";

let firebaseAdminApp: ReturnType<typeof initializeApp> | undefined;
let firestore: Firestore | undefined;
let auth: Auth | undefined;

const REQUIRED_ENV_VARS = [
  "FIREBASE_PROJECT_ID",
  "FIREBASE_CLIENT_EMAIL",
  "FIREBASE_PRIVATE_KEY",
] as const;

export function getMissingFirebaseAdminEnvVars(): string[] {
  return REQUIRED_ENV_VARS.filter((name) => !process.env[name]?.trim());
}

export function isFirebaseAdminConfigured(): boolean {
  return getMissingFirebaseAdminEnvVars().length === 0;
}

function getFirebaseAdminApp() {
  if (firebaseAdminApp) return firebaseAdminApp;
  if (getApps().length > 0) {
    firebaseAdminApp = getApp();
    return firebaseAdminApp;
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    const missing = getMissingFirebaseAdminEnvVars();
    throw new Error(
      `Firebase Admin credentials are missing (${missing.join(", ") || "unknown"}). Check server environment variables.`
    );
  }

  firebaseAdminApp = initializeApp({
    projectId,
    credential: cert({ projectId, clientEmail, privateKey }),
  });

  return firebaseAdminApp;
}

function getAdminFirestore(): Firestore {
  firestore ??= getFirestore(getFirebaseAdminApp());
  return firestore;
}

function getAdminAuth(): Auth {
  auth ??= getAuth(getFirebaseAdminApp());
  return auth;
}

export const adminDb = new Proxy({} as Firestore, {
  get(_target, property) {
    const database = getAdminFirestore();
    const value = Reflect.get(database, property, database);
    return typeof value === "function" ? value.bind(database) : value;
  },
});

export const adminAuth = new Proxy({} as Auth, {
  get(_target, property) {
    const firebaseAuth = getAdminAuth();
    const value = Reflect.get(firebaseAuth, property, firebaseAuth);
    return typeof value === "function" ? value.bind(firebaseAuth) : value;
  },
});
