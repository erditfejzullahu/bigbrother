# Performance Optimizations

This document outlines the performance optimizations implemented in the BigBrother application.

## React Component Optimizations

### 1. **Chat Component** (`components/Chat.tsx`)
- ✅ **useMemo** for `displayedMessages` - Prevents recalculation of sliced messages array on every render
- ✅ **useCallback** for `scrollToBottom` - Prevents function recreation
- ✅ **useCallback** for `handleSend` - Memoizes message sending logic with proper dependencies

### 2. **Voting Component** (`components/Voting.tsx`)
- ✅ **useCallback** for `fetchParticipants` - Prevents recreation of fetch function
- ✅ **useCallback** for `handleVote` - Memoizes voting logic
- ✅ **Proper dependency arrays** - Ensures functions update only when necessary

### 3. **VideoPlayer Component** (`components/VideoPlayer.tsx`)
- ✅ **useMemo** for `channels` array - Prevents recreation of static channel data
- ✅ **useRef** for video and HLS instances - Avoids unnecessary re-renders

## API Optimizations

### 1. **Rate Limiting** (`lib/rate-limit.ts`)
- ✅ **In-memory caching** - Fast lookups without database queries
- ✅ **Automatic cleanup** - Removes expired entries to prevent memory leaks
- ✅ **Efficient data structures** - Uses Map for O(1) lookups

### 2. **Database Queries**
- ✅ **Limited results** - Messages limited to 50, users to 100
- ✅ **Indexed queries** - Uses Prisma's efficient query builder
- ✅ **Select specific fields** - Only fetches needed data

## Image Processing Optimizations

### 1. **Upload Endpoint** (`app/api/upload/route.ts`)
- ✅ **WebP conversion** - Reduces file sizes by 25-35%
- ✅ **Image resizing** - Max 200x200px for avatars
- ✅ **Quality optimization** - 60% quality for good balance
- ✅ **Rate limiting** - 10 uploads per hour prevents abuse

## Socket.io Optimizations

### 1. **Server** (`server.ts`)
- ✅ **Connection pooling** - Reuses database connections
- ✅ **Efficient message broadcasting** - Only sends to connected clients
- ✅ **Prisma client singleton** - Single database connection

## Frontend Optimizations

### 1. **Dynamic Imports**
- ✅ **EmojiPicker** - Loaded only when needed (dynamic import with SSR disabled)
- ✅ **Code splitting** - Reduces initial bundle size

### 2. **State Management**
- ✅ **Local state** - Uses React state for component-specific data
- ✅ **Ref usage** - Avoids re-renders for DOM references

## Streaming Optimizations

### 1. **FFmpeg Transcoding**
- ✅ **Video copy** - No re-encoding (`-c:v copy`)
- ✅ **Audio transcode only** - AAC encoding for browser compatibility
- ✅ **HLS segmentation** - 2-second segments for low latency
- ✅ **Segment deletion** - Automatic cleanup of old segments

### 2. **HLS.js Configuration**
- ✅ **Low latency mode** - Reduced buffering
- ✅ **Worker enabled** - Offloads processing to web worker
- ✅ **Error recovery** - Automatic retry on network errors

## Future Optimization Opportunities

### 1. **Caching**
- Consider Redis for rate limiting in production
- Implement CDN for static assets
- Add service worker for offline support

### 2. **Database**
- Add database indexes for frequently queried fields
- Implement connection pooling for high traffic
- Consider read replicas for scaling

### 3. **React**
- Implement React.memo for expensive components
- Add virtualization for long message lists (if needed beyond 30)
- Consider lazy loading for images

### 4. **Bundle Size**
- Analyze bundle with webpack-bundle-analyzer
- Tree-shake unused dependencies
- Consider lighter alternatives for heavy libraries

## Monitoring

To monitor performance:
1. Use React DevTools Profiler
2. Monitor API response times
3. Track memory usage in rate limiter
4. Monitor FFmpeg CPU usage
5. Check HLS segment delivery times
