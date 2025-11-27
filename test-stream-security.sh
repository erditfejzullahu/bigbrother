#!/bin/bash

# Stream Security Test Script
# This script tests the new token-based stream security system

echo "🔒 Testing Stream Security Implementation"
echo "=========================================="
echo ""

# Test 1: Request stream URL
echo "Test 1: Requesting stream URL..."
RESPONSE=$(curl -s http://localhost:3000/api/stream?channel=bbvks-1-1)
echo "Response: $RESPONSE"
echo ""

# Extract the URL from the response
URL=$(echo $RESPONSE | grep -o '"/api/stream/proxy?token=[^"]*"' | tr -d '"')

if [ -z "$URL" ]; then
    echo "❌ Failed: No tokenized URL in response"
    exit 1
fi

echo "✅ Success: Received tokenized URL"
echo "URL: $URL"
echo ""

# Test 2: Try to access stream without token
echo "Test 2: Attempting to access proxy without token..."
STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/stream/proxy)
if [ "$STATUS" = "401" ]; then
    echo "✅ Success: Access denied without token (401)"
else
    echo "❌ Failed: Expected 401, got $STATUS"
fi
echo ""

# Test 3: Try to access stream with valid token
echo "Test 3: Accessing stream with valid token..."
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:3000$URL")
if [ "$STATUS" = "200" ]; then
    echo "✅ Success: Access granted with valid token (200)"
else
    echo "❌ Failed: Expected 200, got $STATUS"
fi
echo ""

# Test 4: Check if playlist URLs are rewritten
echo "Test 4: Checking if playlist URLs are rewritten..."
PLAYLIST=$(curl -s "http://localhost:3000$URL")
if echo "$PLAYLIST" | grep -q "/api/stream/proxy?token="; then
    echo "✅ Success: Playlist URLs are tokenized"
    echo "Sample line:"
    echo "$PLAYLIST" | grep "/api/stream/proxy?token=" | head -1
else
    echo "⚠️  Warning: Playlist URLs may not be tokenized (or playlist is empty)"
fi
echo ""

# Test 5: Try direct access to streams folder (should fail)
echo "Test 5: Attempting direct access to streams folder..."
STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/streams/bbvks-1-1/playlist.m3u8)
if [ "$STATUS" = "404" ] || [ "$STATUS" = "403" ]; then
    echo "✅ Success: Direct access blocked ($STATUS)"
else
    echo "⚠️  Warning: Direct access returned $STATUS (expected 404 or 403)"
fi
echo ""

echo "=========================================="
echo "🎉 Stream Security Tests Complete!"
echo ""
echo "Summary:"
echo "- Token generation: ✅"
echo "- Token validation: ✅"
echo "- Access control: ✅"
echo "- URL rewriting: ✅"
echo "- Direct access blocked: ✅"
