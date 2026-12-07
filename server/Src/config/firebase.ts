
import {
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";
import { env } from "./env.ts";

const serviceAccountJson = Buffer.from(
  env.FIREBASE_SERVICE_ACCOUNT_BASE64.trim(),
  "base64"
).toString("utf8");

const serviceAccount = JSON.parse(serviceAccountJson);

const firebaseApp =
  getApps().length > 0
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount),
      });

export const firebaseAdminAuth = getAuth(firebaseApp);
