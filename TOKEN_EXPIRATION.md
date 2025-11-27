# Token Expiration Handling

## Overview

Tokens in the stream security system expire after **5 minutes**. This document explains how token expiration is handled and why it doesn't interrupt playback.

## How Token Expiration Works

### Token Lifecycle

```
Token Generated → Valid for 5 minutes → Expires → Returns 403
```

### Token Types

1. **Playlist Token** - For accessing `playlist.m3u8`
2. **Segment Tokens** - For accessing individual `.ts` video segments

Each file request gets its own unique token with its own expiration time.

## Automatic Handling (No User Impact)

### For Live Streams ✅

Live streams are **automatically handled** without any interruption:

1. **HLS.js refreshes the playlist** every few seconds (typically 2-6 seconds)
2. **Each refresh goes through the proxy** with the current token
3. **The proxy rewrites all segment URLs** with fresh tokens
4. **Old tokens expire** but are no longer needed
5. **Playback continues seamlessly** ✅

**Example Timeline:**
```
00:00 - User starts watching
      - Gets playlist token (expires at 00:05)
      - Playlist contains segments with tokens (expire at 00:05)

00:03 - HLS.js refreshes playlist automatically
      - Gets NEW playlist token (expires at 00:08)
      - Playlist contains segments with NEW tokens (expire at 00:08)

00:05 - Original tokens expire
      - ✅ No problem! Player already has fresh tokens

00:06 - HLS.js refreshes playlist again
      - Gets NEW tokens (expire at 00:11)
      - ✅ Continuous playback, no interruption
```

### For Paused Videos ✅

If a user **pauses for more than 5 minutes**:

1. **Tokens expire** while video is paused
2. **User resumes playback**
3. **HLS.js tries to load segments** with expired tokens
4. **Proxy returns 403 error**
5. **VideoPlayer detects 403** in error handler
6. **Automatically fetches fresh stream URL**
7. **Playback resumes** with new tokens ✅

This is handled in `components/VideoPlayer.tsx`:

```typescript
hls.on(Hls.Events.ERROR, (event, data) => {
    if (data.fatal) {
        switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
                // Check if it's a 403 error (token expired)
                if (data.response?.code === 403) {
                    console.log("Token expired, fetching fresh stream URL...");
                    fetchStreamUrl(); // Get fresh tokens
                } else {
                    hls.startLoad();
                }
                break;
            // ... other error handling
        }
    }
});
```

## Why 5 Minutes?

The 5-minute expiration is a balance between:

- **Security** - Short enough to limit exposure if a token is compromised
- **Performance** - Long enough to avoid excessive token generation
- **User Experience** - Covers typical HLS refresh intervals with margin

For live streams, HLS.js refreshes every 2-6 seconds, so tokens are refreshed **60-150 times** before expiring.

## Adjusting Token Validity

To change the token expiration time, edit `/lib/stream-token.ts`:

```typescript
// Current: 5 minutes
const TOKEN_VALIDITY = 5 * 60 * 1000;

// Examples:
const TOKEN_VALIDITY = 10 * 60 * 1000;  // 10 minutes
const TOKEN_VALIDITY = 2 * 60 * 1000;   // 2 minutes
const TOKEN_VALIDITY = 30 * 60 * 1000;  // 30 minutes
```

**Recommendations:**
- **Live Streams**: 5-10 minutes (current default is good)
- **VOD**: 15-30 minutes (if you add VOD support)
- **High Security**: 2-3 minutes
- **Low Security**: 30-60 minutes

## Testing Token Expiration

### Manual Test

1. **Get a token:**
   ```bash
   curl http://localhost:3000/api/stream?channel=bbvks-1-1
   ```

2. **Wait 5 minutes**

3. **Try to use the expired token:**
   ```bash
   curl "http://localhost:3000/api/stream/proxy?token=<expired-token>"
   ```

4. **Expected result:**
   ```json
   {"error":"Invalid or expired token"}
   ```

### Automated Test

Create a test script to verify expiration:

```bash
#!/bin/bash
# Get token
TOKEN=$(curl -s http://localhost:3000/api/stream?channel=bbvks-1-1 | jq -r '.url' | sed 's/.*token=//')

# Test immediately (should work)
echo "Testing fresh token..."
curl -s -o /dev/null -w "%{http_code}" "http://localhost:3000/api/stream/proxy?token=$TOKEN"
# Output: 200

# Wait 5 minutes
echo "Waiting 5 minutes for token to expire..."
sleep 300

# Test expired token (should fail)
echo "Testing expired token..."
curl -s -o /dev/null -w "%{http_code}" "http://localhost:3000/api/stream/proxy?token=$TOKEN"
# Output: 403
```

## Monitoring Token Expiration

### Server Logs

Token expiration attempts are logged:

```
Error verifying token: Token expired
```

### Client Logs

The VideoPlayer logs token refresh:

```
Token expired, fetching fresh stream URL...
```

### Metrics to Track (Optional)

Consider tracking:
- Number of 403 errors (expired tokens)
- Token refresh frequency
- Average token lifetime before use
- Tokens that expire without being used

## Edge Cases

### 1. User Pauses for Exactly 5 Minutes
- ✅ Handled by automatic refresh on 403 error

### 2. Network Interruption During Token Refresh
- ✅ HLS.js will retry and eventually get fresh tokens

### 3. Server Clock Skew
- ⚠️ Ensure server time is accurate (use NTP)
- Token expiration is based on server time

### 4. Multiple Tabs/Players
- ✅ Each tab gets its own tokens
- No interference between tabs

## Summary

✅ **Live streams**: Automatic, seamless token refresh  
✅ **Paused videos**: Automatic recovery on resume  
✅ **No user impact**: Completely transparent  
✅ **Secure**: Tokens expire quickly  
✅ **Performant**: Minimal overhead  

Token expiration is **completely handled automatically** and users will never notice it happening!
