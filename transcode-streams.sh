#!/bin/bash

# FFmpeg HLS Transcoder for Big Brother Streams
# Simple working version

# Configuration
STREAM_URL_1="${STREAM_URL_1:-http://line.ottcst.org:80/EM54erkuYktE5Ai/FHqvQ2kECUNULf8/1694100}"
STREAM_URL_2="${STREAM_URL_2:-https://cdn-1.bbvipal4.xyz/memfs/a4d30f2c-7f6d-4956-80c0-6870cba4489d_output_0.m3u8}"
STREAM_URL_3="${STREAM_URL_3:-http://line.ottcst.org:80/Y1CgTEmXgkVvkLV/CECNELF3HP/1694099}"
STREAM_URL_4="${STREAM_URL_4:-https://cdn-2.bbvipal4.xyz/memfs/48739929-5c6a-4c07-af36-b29b44ecfbc2.m3u8}"

OUTPUT_DIR="/public/streams"
mkdir -p "$OUTPUT_DIR"

# Function to transcode a stream
transcode_stream() {
    local stream_url=$1
    local channel_id=$2
    local is_interlaced=$3
    local output_path="$OUTPUT_DIR/$channel_id"
    
    mkdir -p "$output_path"
    
    echo "Starting transcoding for $channel_id from $stream_url (Interlaced: $is_interlaced)"
    
    while true; do
        if [ "$is_interlaced" = "true" ]; then
            # Re-encode with deinterlacing for interlaced streams
            ffmpeg -i "$stream_url" \
                -vf "yadif, \
                     drawtext=text='shikobigbrother.com':fontcolor=white@0.5:fontsize=56:x=(w-text_w)/2:y=(h-text_h)/2:box=0, \
                     drawtext=text='shikobigbrother.com':fontcolor=white:fontsize=20:x=(w-text_w)/2:y=h-th-10:box=1:boxcolor=black@0.8:boxborderw=5" \
                -c:v libx264 \
                -preset fast \
                -tune zerolatency \
                -crf 23 \
                -c:a aac \
                -b:a 128k \
                -f hls \
                -hls_time 2 \
                -hls_list_size 5 \
                -hls_flags delete_segments+append_list+independent_segments \
                -hls_segment_filename "$output_path/segment_%03d.ts" \
                "$output_path/playlist.m3u8" \
                2>&1 | while read line; do
                    echo "[$channel_id] $line"
                done
        else
            # Copy video for progressive streams (no re-encoding)
            ffmpeg -i "$stream_url" \
                -c:v copy \
                -c:a aac \
                -b:a 128k \
                -f hls \
                -hls_time 2 \
                -hls_list_size 5 \
                -hls_flags delete_segments+append_list \
                -hls_segment_filename "$output_path/segment_%03d.ts" \
                -hls_playlist_type event \
                -avoid_negative_ts make_zero \
                -flush_packets 1 \
                -fflags +genpts+nobuffer \
                -flags low_delay \
                -strict experimental \
                "$output_path/playlist.m3u8" \
                2>&1 | while read line; do
                    echo "[$channel_id] $line"
                done
        fi
        
        echo "[$channel_id] FFmpeg stopped, restarting in 5 seconds..."
        sleep 5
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