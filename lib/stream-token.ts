import crypto from 'crypto';

// Secret key for signing tokens - should be in environment variables
const SECRET_KEY = process.env.STREAM_SECRET_KEY || 'your-secret-key-change-this';

// Token validity duration (in milliseconds) - 5 minutes
const TOKEN_VALIDITY = 5 * 60 * 1000;

export interface StreamToken {
  channel: string;
  file: string;
  exp: number; // expiration timestamp
}

/**
 * Generate a secure token for stream access
 */
export function generateStreamToken(channel: string, file: string): string {
  const exp = Date.now() + TOKEN_VALIDITY;
  
  const payload: StreamToken = {
    channel,
    file,
    exp,
  };
  
  const payloadStr = JSON.stringify(payload);
  const payloadB64 = Buffer.from(payloadStr).toString('base64url');
  
  // Create HMAC signature
  const signature = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(payloadB64)
    .digest('base64url');
  
  return `${payloadB64}.${signature}`;
}

/**
 * Verify and decode a stream token
 */
export function verifyStreamToken(token: string): StreamToken | null {
  try {
    const [payloadB64, signature] = token.split('.');
    
    if (!payloadB64 || !signature) {
      return null;
    }
    
    // Verify signature
    const expectedSignature = crypto
      .createHmac('sha256', SECRET_KEY)
      .update(payloadB64)
      .digest('base64url');
    
    if (signature !== expectedSignature) {
      console.error('Invalid token signature');
      return null;
    }
    
    // Decode payload
    const payloadStr = Buffer.from(payloadB64, 'base64url').toString('utf-8');
    const payload: StreamToken = JSON.parse(payloadStr);
    
    // Check expiration
    if (Date.now() > payload.exp) {
      console.error('Token expired');
      return null;
    }
    
    return payload;
  } catch (error) {
    console.error('Error verifying token:', error);
    return null;
  }
}

/**
 * Generate a unique stream URL with token
 */
export function generateSecureStreamUrl(channel: string, file: string): string {
  const token = generateStreamToken(channel, file);
  return `/api/stream/proxy?token=${token}`;
}
