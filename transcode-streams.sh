#!/bin/bash

# FFmpeg HLS Transcoder - Fixed buffering issues

# Configuration
STREAM_URL_1="${STREAM_URL_1:-http://line.ottcst.org:80/EM54erkuYktE5Ai/FHqvQ2kECUNULf8/1694100}"
STREAM_URL_2="${STREAM_URL_2:-https://cndas342.bbvipal4.xyz/memfs/a4d30f2c-7f6d-4956-80c0-6870cba4489d_output_0.m3u8}"
STREAM_URL_3="${STREAM_URL_3:-http://line.ottcst.org:80/Y1CgTEmXgkVvkLV/CECNELF3HP/1694099}"
STREAM_URL_4="${STREAM_URL_4:-https://cndas342.bbvipal4.xyz/memfs/ae40b0f2-de0d-4483-9fb5-9697cbff13b6_output_0.m3u8}"

OUTPUT_DIR="./public/streams"
mkdir -p "$OUTPUT_DIR"

# Warp Proxy Configuration
# Set ENABLE_WARP to true to route streams through Cloudflare Warp
ENABLE_WARP="${ENABLE_WARP:-false}"
WARP_PROXY="${WARP_PROXY:-socks5://127.0.0.1:40000}"

# Start Wireproxy if enabled and not running
if [ "$ENABLE_WARP" = "true" ]; then
    if ! pgrep -f "wireproxy" > /dev/null; then
        echo "Starting Cloudflare Warp (wireproxy)..."
        if [ -f "./tools/wireproxy" ] && [ -f "./tools/wireproxy.conf" ]; then
            ./tools/wireproxy -c ./tools/wireproxy.conf > ./logs/wireproxy.log 2>&1 &
            WIREPROXY_PID=$!
            echo "Wireproxy started with PID $WIREPROXY_PID"
            # Give it a moment to connect
            sleep 5
            
            # Verify connection
            echo "Verifying Warp connection..."
            if curl -x socks5h://127.0.0.1:40000 -s --connect-timeout 5 https://www.cloudflare.com/cdn-cgi/trace | grep -q "warp=on"; then
                echo "✅ Connected to Cloudflare Warp!"
                curl -x socks5h://127.0.0.1:40000 -s https://www.cloudflare.com/cdn-cgi/trace | grep -E "ip=|warp=|loc=" | sed 's/^/   /'
            else
                echo "⚠️  Warning: Could not verify Warp connection, but proceeding..."
            fi
        else
            echo "Error: wireproxy tools not found in ./tools/"
            exit 1
        fi
    else
        echo "Wireproxy is already running."
    fi
fi

# Cleanup function to kill wireproxy on exit
cleanup() {
    if [ -n "$WIREPROXY_PID" ]; then
        echo "Stopping Wireproxy..."
        kill "$WIREPROXY_PID"
    fi
    # Also kill background ffmpeg processes
    pkill -P $$
}
trap cleanup EXIT

# Function to transcode a stream
transcode_stream() {
    local stream_url=$1
    local channel_id=$2
    local is_interlaced=$3
    local output_path="$OUTPUT_DIR/$channel_id"
    
    mkdir -p "$output_path"
    
    local proxy_opts=""
    if [ "$ENABLE_WARP" = "true" ]; then
        proxy_opts="-http_proxy $WARP_PROXY"
        echo "Starting transcoding for $channel_id from $stream_url (Interlaced: $is_interlaced) via WARP"
    else
        echo "Starting transcoding for $channel_id from $stream_url (Interlaced: $is_interlaced)"
    fi
    
    while true; do
        if [ "$is_interlaced" = "true" ]; then
            # Re-encode with deinterlacing and watermark - FIXED BUFFERING ISSUES
            ffmpeg $proxy_opts -re -i "$stream_url" \
            -vf "yadif=0:-1:0, \
                drawtext=text='www.shikobigbrother.com':fontcolor=white@0.4:fontsize=60:x=(w-text_w)/2:y=(h-text_h)/2:box=0, \
                drawtext=text='www.shikobigbrother.com':fontcolor=white:fontsize=24:x=(w-text_w)/2:y=h-th-20:box=1:boxcolor=black@0.7:boxborderw=10:borderw=2:bordercolor=white@0.3" \
            -c:v libx264 \
            -preset ultrafast \
            -crf 23 \
            -maxrate 3000k \
            -bufsize 6000k \
            -g 60 \
            -keyint_min 60 \
            -r 30 \
            -c:a aac \
            -b:a 128k \
            -ac 2 \
            -ar 44100 \
            -f hls \
            -hls_time 6 \
            -hls_list_size 10 \
            -hls_flags delete_segments+append_list+independent_segments \
            -hls_segment_filename "$output_path/segment_%03d.ts" \
            -fflags +genpts+discardcorrupt \
            -flags low_delay \
            -avoid_negative_ts make_zero \
            "$output_path/playlist.m3u8" \
            2>&1 | while read line; do
                echo "[$channel_id] $line"
            done
        else
            # Copy video for progressive streams
            ffmpeg $proxy_opts -i "$stream_url" \
                -c:v copy \
                -c:a aac \
                -b:a 128k \
                -f hls \
                -hls_time 6 \
                -hls_list_size 10 \
                -hls_flags delete_segments+append_list+independent_segments \
                -hls_segment_filename "$output_path/segment_%03d.ts" \
                "$output_path/playlist.m3u8" \
                2>&1 | while read line; do
                    echo "[$channel_id] $line"
                done
        fi
        
        echo "[$channel_id] FFmpeg stopped, restarting in 3 seconds..."
        sleep 3
    done
}

# Start all streams in background
transcode_stream "$STREAM_URL_1" "bbvks-1-1" "true" &
transcode_stream "$STREAM_URL_2" "bbvks-1-2" "false" &
transcode_stream "$STREAM_URL_3" "bbvks-2-1" "true" &
transcode_stream "$STREAM_URL_4" "bbvks-2-2" "false" &

echo "All streams started. Press Ctrl+C to stop."

# Wait for all background processes
wait