import admin from "firebase-admin";

if (!admin.apps.length) {
  // Initialize Firebase Admin with service account
  // In production, this would use FIREBASE_SERVICE_ACCOUNT_KEY
  // For development, we'll use the application default credentials
  admin.initializeApp({
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  });
}

export const auth = admin.auth();
export default admin;
