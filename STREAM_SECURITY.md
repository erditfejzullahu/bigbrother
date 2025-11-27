# Stream Security Configuration

## Overview

The stream system now uses a secure token-based authentication system to protect access to the `/streams/` folder. Instead of serving direct URLs to playlist files, the system generates unique, time-limited tokens for each stream request.

## How It Works

1. **Token Generation**: When a client requests a stream, the server generates a unique token containing:
   - Channel name
   - File name (playlist.m3u8 or segment .ts files)
   - Expiration timestamp (5 minutes from generation)
   - HMAC-SHA256 signature for verification

2. **Secure URLs**: Instead of `/streams/channel/playlist.m3u8`, clients receive:
   ```
   /api/stream/proxy?token=<unique-token>
   ```

3. **Token Verification**: Each request to the proxy route:
   - Validates the token signature
   - Checks expiration
   - Verifies the requested file path
   - Serves the file only if all checks pass

4. **Playlist Rewriting**: When serving .m3u8 playlists, all segment references are automatically rewritten to use tokenized URLs.

## Environment Variables

Add the following to your `.env` file:

```env
# Stream Security Secret Key
# IMPORTANT: Use a strong, random secret in production
STREAM_SECRET_KEY="your-secret-key-change-this-in-production"
```

To generate a secure key, you can use:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Security Features

- ✅ **Token-based authentication**: No direct access to stream files
- ✅ **Time-limited tokens**: Tokens expire after 5 minutes
- ✅ **HMAC signatures**: Prevents token tampering
- ✅ **Path traversal protection**: Validates all file paths
- ✅ **CORS protection**: Only allowed origins can access streams
- ✅ **Automatic URL rewriting**: All playlist segments are protected

## Token Validity

Tokens are valid for **5 minutes** by default. This can be adjusted in `/lib/stream-token.ts`:

```typescript
const TOKEN_VALIDITY = 5 * 60 * 1000; // 5 minutes in milliseconds
```

## API Endpoints

### GET /api/stream
Returns a unique, tokenized stream URL for the requested channel.

**Query Parameters:**
- `channel` (optional): Channel name (default: "bbvks-1-1")

**Response:**
```json
{
  "url": "/api/stream/proxy?token=<unique-token>",
  "type": "hls"
}
```

### GET /api/stream/proxy
Serves the actual stream file after token validation.

**Query Parameters:**
- `token` (required): The secure token

**Response:**
- 200: File content with appropriate content-type
- 401: Token missing
- 403: Invalid or expired token
- 404: File not found

## Files Modified/Created

1. **Created**: `/lib/stream-token.ts` - Token generation and verification
2. **Created**: `/app/api/stream/proxy/route.ts` - Secure file serving proxy
3. **Modified**: `/app/api/stream/route.ts` - Returns tokenized URLs
4. **Created**: `STREAM_SECURITY.md` - This documentation

## Testing

After starting your development server, the stream URLs will automatically use the new secure system. No changes are needed in the client code as the API response format remains the same (just the URL format changes).

## Production Deployment

Before deploying to production:

1. ✅ Set a strong `STREAM_SECRET_KEY` in your production environment
2. ✅ Update `ALLOWED_ORIGINS` in both route files with your production domain
3. ✅ Ensure the `/streams/` folder is NOT publicly accessible via static file serving
4. ✅ Consider adjusting `TOKEN_VALIDITY` based on your needs

## Troubleshooting

**Issue**: "Invalid or expired token" errors
- **Solution**: Tokens expire after 5 minutes. The client will automatically request a new URL.

**Issue**: "File not found" errors
- **Solution**: Ensure the stream files exist in `/public/streams/<channel>/`

**Issue**: CORS errors
- **Solution**: Add your domain to `ALLOWED_ORIGINS` in the route files
