# SONIC AI - Professional Audio Mastering Platform

## Overview

SONIC AI is a comprehensive audio mastering platform that leverages AI technology to provide professional-grade audio enhancement services. The application features a modern web interface built with React/TypeScript and a Node.js backend, offering multiple subscription tiers with varying levels of functionality and AI-powered audio processing capabilities.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and production builds
- **Styling**: Tailwind CSS with custom mechanical/LED design system
- **State Management**: TanStack Query (React Query) for server state
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui design system

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT tokens with OAuth (Google/Apple) support
- **File Handling**: Multer for audio file uploads
- **AI Integration**: OpenAI API for audio analysis and processing

### Database Design
- **ORM**: Drizzle with PostgreSQL dialect
- **Schema**: Centralized in `shared/schema.ts` for type safety
- **Key Tables**: users, audioTracks, sessions, trackLikes, trackComments, moodAnalysis
- **Features**: OAuth fields, subscription management, track processing states

## Key Components

### Audio Processing Pipeline
1. **Upload Handler**: Multer-based file upload with validation
2. **AI Analysis**: OpenAI integration for audio characteristic analysis
3. **Processing Engine**: Multiple mastering algorithms (basic, enhanced, professional)
4. **Progress Tracking**: WebSocket-based real-time progress updates
5. **Export System**: Multiple format support with metadata embedding

### Subscription System
- **Free Tier**: 20 masters/month, basic features
- **Pro Tier**: Unlimited masters, advanced controls, priority processing
- **Ultra Tier**: Premium features, batch processing, collaboration tools
- **Stripe Integration**: Payment processing and subscription management

### Authentication & Authorization
- **Multi-Strategy Auth**: Email/password and OAuth (Google, Apple)
- **Session Management**: Express sessions with PostgreSQL storage
- **JWT Tokens**: Stateless authentication for API endpoints
- **Passport.js**: OAuth strategy implementation

### AI Features
- **Audio Mastering**: Multiple AI models for different quality levels
- **Mood Analysis**: Content analysis for genre and mood detection
- **Quality Enhancement**: Loudness, clarity, dynamics, and stereo width optimization
- **Real-time Processing**: Progress tracking with WebSocket updates

## Data Flow

1. **User Registration/Login** → JWT token generation → Session establishment
2. **Audio Upload** → File validation → Database record creation → Processing queue
3. **AI Processing** → OpenAI analysis → Local enhancement → Progress broadcast
4. **Result Storage** → Processed file saving → Database status update → User notification
5. **Download/Export** → Format conversion → Metadata embedding → File delivery

## External Dependencies

### Core Infrastructure
- **Database**: Neon PostgreSQL (serverless)
- **File Storage**: Local filesystem with upload directory management
- **Authentication**: Google OAuth, Apple OAuth
- **Payment Processing**: Stripe for subscription management

### AI Services
- **OpenAI API**: GPT-4o for audio analysis and recommendations
- **Whisper API**: Audio transcription and duration analysis
- **Custom AI Models**: Fallback processing algorithms

### Development Tools
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Production bundling for server code
- **Vite**: Frontend development and building

## Deployment Strategy

### Production Build
- **Frontend**: Vite build to `dist/public`
- **Backend**: ESBuild bundle to `dist/index.js`
- **Static Serving**: Express static middleware for production assets
- **Autoscale Deployment**: Replit autoscale target

## Firebase Hosting and Deployment

### Firebase Services Overview

SONC AI utilizes the following Firebase services for hosting and backend infrastructure:

- **Firebase Hosting**: Static web hosting for the React frontend
- **Cloud Firestore**: NoSQL database for application data
- **Firebase Authentication**: User authentication and OAuth integration
- **Cloud Functions**: Serverless backend API endpoints
- **Firebase Storage**: File storage for audio uploads and processed files
- **Firebase Analytics**: User behavior tracking and performance monitoring

### Database Setup (Cloud Firestore)

#### Collections Structure
```
/users/{userId}
  - email: string
  - displayName: string
  - photoURL: string
  - subscriptionTier: 'free' | 'pro' | 'ultra'
  - subscriptionStatus: 'active' | 'canceled' | 'expired'
  - monthlyMasters: number
  - createdAt: timestamp
  - lastLoginAt: timestamp

/audioTracks/{trackId}
  - userId: string
  - originalFileName: string
  - fileSize: number
  - duration: number
  - status: 'uploading' | 'processing' | 'completed' | 'failed'
  - processingLevel: 'basic' | 'enhanced' | 'professional'
  - originalFileUrl: string
  - processedFileUrl: string
  - createdAt: timestamp
  - completedAt: timestamp

/sessions/{sessionId}
  - userId: string
  - trackIds: string[]
  - name: string
  - createdAt: timestamp
  - updatedAt: timestamp

/trackLikes/{likeId}
  - userId: string
  - trackId: string
  - createdAt: timestamp

/trackComments/{commentId}
  - userId: string
  - trackId: string
  - content: string
  - createdAt: timestamp
```

#### Firestore Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Audio tracks - users can only access their own tracks
    match /audioTracks/{trackId} {
      allow read, write: if request.auth != null &&
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null &&
        request.resource.data.userId == request.auth.uid;
    }

    // Sessions - users can only access their own sessions
    match /sessions/{sessionId} {
      allow read, write: if request.auth != null &&
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null &&
        request.resource.data.userId == request.auth.uid;
    }

    // Track likes and comments - authenticated users only
    match /trackLikes/{likeId} {
      allow read, write: if request.auth != null;
    }

    match /trackComments/{commentId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Firebase Storage Setup

#### Storage Structure
```
/audio-uploads/{userId}/{trackId}/
  - original.{ext}     # Original uploaded file
  - processed.wav      # AI-processed master file
  - metadata.json      # Processing metadata

/user-avatars/{userId}/
  - avatar.{ext}       # User profile pictures
```

#### Storage Security Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Audio files - users can only access their own files
    match /audio-uploads/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // User avatars - users can only access their own avatars
    match /user-avatars/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Cloud Functions Setup

#### Required Functions
1. **processAudio**: Handles AI audio mastering
2. **updateUserSubscription**: Manages Stripe webhook events
3. **cleanupExpiredFiles**: Removes old processed files
4. **sendNotifications**: Handles email notifications

#### Function Configuration
```typescript
// functions/src/index.ts
import { onCall, onRequest } from 'firebase-functions/v2/https';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';

export const processAudio = onCall({
  region: 'us-central1',
  memory: '2GiB',
  timeoutSeconds: 540,
  secrets: ['OPENAI_API_KEY']
}, async (request) => {
  // Audio processing logic
});

export const stripeWebhook = onRequest({
  region: 'us-central1',
  secrets: ['STRIPE_WEBHOOK_SECRET']
}, async (req, res) => {
  // Stripe webhook handling
});
```

### Environment Configuration

#### Firebase Project Setup
1. Create a new Firebase project at https://console.firebase.google.com
2. Enable the following services:
    - Authentication (Google, Apple providers)
    - Firestore Database
    - Storage
    - Hosting
    - Functions
    - Analytics

#### Environment Variables
```bash
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Cloud Functions Environment
OPENAI_API_KEY=your_openai_key
STRIPE_SECRET_KEY=your_stripe_secret
STRIPE_WEBHOOK_SECRET=your_webhook_secret
```

### Deployment Steps

#### Prerequisites
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login to Firebase: `firebase login`
3. Initialize project: `firebase init`

#### Frontend Deployment
```bash
# Build the React application
npm run build

# Deploy to Firebase Hosting
firebase deploy --only hosting
```

#### Cloud Functions Deployment
```bash
# Navigate to functions directory
cd functions

# Install dependencies
npm install

# Deploy functions
firebase deploy --only functions
```

#### Complete Deployment
```bash
# Deploy everything at once
firebase deploy

# Deploy specific services
firebase deploy --only hosting,functions,firestore,storage
```

#### Firebase Configuration Files

**firebase.json**
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "/static/**",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      }
    ]
  },
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  },
  "storage": {
    "rules": "storage.rules"
  },
  "functions": {
    "source": "functions",
    "runtime": "nodejs18"
  }
}
```

**firestore.indexes.json**
```json
{
  "indexes": [
    {
      "collectionGroup": "audioTracks",
      "queryScope": "COLLECTION",
      "fields": [
        {
          "fieldPath": "userId",
          "order": "ASCENDING"
        },
        {
          "fieldPath": "createdAt",
          "order": "DESCENDING"
        }
      ]
    },
    {
      "collectionGroup": "audioTracks",
      "queryScope": "COLLECTION",
      "fields": [
        {
          "fieldPath": "userId",
          "order": "ASCENDING"
        },
        {
          "fieldPath": "status",
          "order": "ASCENDING"
        }
      ]
    }
  ]
}
```

### Monitoring and Analytics

#### Performance Monitoring
- Enable Firebase Performance Monitoring in the console
- Add performance tracking to critical user flows
- Monitor Core Web Vitals and custom metrics

#### Error Tracking
- Integrate Firebase Crashlytics for error reporting
- Set up custom error logging for Cloud Functions
- Monitor function execution times and failure rates

#### Usage Analytics
- Track user engagement with Firebase Analytics
- Monitor subscription conversion rates
- Analyze audio processing usage patterns

### Backup and Recovery

#### Automated Backups
```bash
# Schedule daily Firestore exports
gcloud firestore export gs://your-backup-bucket/$(date +%Y-%m-%d)

# Backup Storage files
gsutil -m cp -r gs://your-project.appspot.com gs://your-backup-bucket/storage-backup/$(date +%Y-%m-%d)
```

#### Disaster Recovery Plan
1. **Database Recovery**: Restore from Firestore export
2. **File Recovery**: Restore from Storage backup
3. **Function Recovery**: Redeploy from source control
4. **Configuration Recovery**: Restore environment variables

### Security Considerations

#### Authentication Security
- Enable multi-factor authentication for admin accounts
- Implement rate limiting on authentication endpoints
- Use Firebase App Check for additional security

#### Data Protection
- Encrypt sensitive data before storing in Firestore
- Implement proper CORS policies
- Regular security audits and dependency updates

#### API Security
- Validate all inputs in Cloud Functions
- Implement proper error handling without exposing internals
- Use Firebase Security Rules for database access control

## Changelog

## User Preferences

Preferred communication style: Simple, everyday language.
