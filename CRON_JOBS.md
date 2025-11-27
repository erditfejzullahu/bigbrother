# Message Cleanup Cron Job

## Overview
This application includes an automated cron job that deletes messages older than 30 minutes every hour.

## Implementation Details

### Cron Schedule
- **Frequency**: Every hour (at minute 0)
- **Cron Expression**: `0 * * * *`
- **Action**: Deletes all messages where `createdAt` is 30 minutes or older

### Files Created/Modified

1. **`lib/cron-jobs.ts`** - Main cron job implementation
   - `deleteOldMessages()`: Function that performs the cleanup
   - `initializeCronJobs()`: Initializes all cron jobs

2. **`server.ts`** - Modified to initialize cron jobs on server start
   - Added import for `initializeCronJobs`
   - Calls `initializeCronJobs()` when the server starts

3. **`app/api/messages/cleanup/route.ts`** - Manual cleanup endpoint
   - Allows manual triggering of message cleanup for testing

## Usage

### Automatic Cleanup
The cron job runs automatically every hour. No action is required.

### Manual Cleanup (Testing)
You can manually trigger the cleanup by making a POST request:

```bash
curl -X POST http://localhost:3000/api/messages/cleanup
```

Response:
```json
{
  "success": true,
  "deletedCount": 5,
  "message": "Successfully deleted 5 messages older than 30 minutes"
}
```

## Monitoring

The cron job logs its activity to the console:
- When initialized: `[Cron Job] Initialized: Delete messages older than 30 minutes (runs every hour)`
- When running: `[Cron Job] Running scheduled task: Delete old messages`
- After completion: `[Cron Job] Deleted X messages older than 30 minutes`

## Customization

### Change the Schedule
Edit the cron expression in `lib/cron-jobs.ts`:

```typescript
// Current: Every hour at minute 0
cron.schedule("0 * * * *", async () => { ... });

// Examples:
// Every 30 minutes: "*/30 * * * *"
// Every day at midnight: "0 0 * * *"
// Every 15 minutes: "*/15 * * * *"
```

### Change the Age Threshold
Edit the time calculation in `deleteOldMessages()`:

```typescript
// Current: 30 minutes
const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

// Examples:
// 1 hour: new Date(Date.now() - 60 * 60 * 1000)
// 15 minutes: new Date(Date.now() - 15 * 60 * 1000)
// 24 hours: new Date(Date.now() - 24 * 60 * 60 * 1000)
```

## Dependencies

- **node-cron**: ^3.0.3 - For scheduling cron jobs
- **@types/node-cron**: ^3.0.11 - TypeScript types for node-cron
