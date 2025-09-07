import * as logger from "firebase-functions/logger";
import { onCall, onRequest } from 'firebase-functions/v2/https';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';

// A simple hello world function
export const helloWorld = onRequest((request, response) => {
  logger.info("Hello logs!", {structuredData: true});
  response.send("Hello from Firebase!");
});

export const processAudio = onCall({
  region: 'us-central1',
  memory: '2GiB',
  timeoutSeconds: 540,
  secrets: ['OPENAI_API_KEY']
}, async (request) => {
  // Audio processing logic will go here
  logger.info("Processing audio for user:", request.auth?.uid);
  return { status: "completed" };
});

export const stripeWebhook = onRequest({
  region: 'us-central1',
  secrets: ['STRIPE_WEBHOOK_SECRET']
}, async (req, res) => {
  // Stripe webhook handling will go here
  logger.info("Stripe webhook received");
  res.status(200).send();
});
