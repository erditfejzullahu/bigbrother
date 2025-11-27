# FFmpeg Stream Transcoding Setup

This project uses FFmpeg to transcode HTTP-TS streams to HLS format for browser playback.

## Prerequisites

Install FFmpeg:
```bash
sudo apt update
sudo apt install ffmpeg
```

## Configuration

1. Edit your `.env` file and add your stream URLs:
```env
STREAM_URL_1="http://line.ottcst.org:80/xxxxx/xxxx/123456"
STREAM_URL_2="http://line.ottcst.org:80/xxxxx/xxxx/123456"
STREAM_URL_3="http://line.ottcst.org:80/xxxxx/xxxx/123456"
STREAM_URL_4="http://line.ottcst.org:80/xxxxx/xxxx/123456"
```

2. Make the transcoding script executable:
```bash
chmod +x transcode-streams.sh
```

## Running the Streams

### Option 1: Manual (for testing)
```bash
./transcode-streams.sh
```

### Option 2: Using PM2 (recommended for production)
```bash
# Install PM2
npm install -g pm2

# Start transcoding
pm2 start transcode-streams.sh --name bigbrother-streams

# View logs
pm2 logs bigbrother-streams

# Stop streams
pm2 stop bigbrother-streams

# Restart streams
pm2 restart bigbrother-streams
```

### Option 3: Systemd Service (Linux production)
Create `/etc/systemd/system/bigbrother-streams.service`:
```ini
[Unit]
Description=Big Brother Stream Transcoder
After=network.target

[Service]
Type=simple
User=your-username
WorkingDirectory=/path/to/bigbrother
ExecStart=/path/to/bigbrother/transcode-streams.sh
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Then:
```bash
sudo systemctl daemon-reload
sudo systemctl enable bigbrother-streams
sudo systemctl start bigbrother-streams
sudo systemctl status bigbrother-streams
```

## How It Works

1. FFmpeg reads the HTTP-TS stream from your source
2. Transcodes it to HLS format (playlist.m3u8 + segments)
3. Saves to `public/streams/{channel-id}/`
4. Browser plays the HLS stream via HLS.js

## Troubleshooting

**Stream not playing:**
- Check FFmpeg is running: `ps aux | grep ffmpeg`
- Check logs: `pm2 logs` or `journalctl -u bigbrother-streams`
- Verify stream URL is accessible: `ffprobe http://your-stream-url`

**High CPU usage:**
- The script uses `-c:v copy` to avoid re-encoding video
- Only audio is transcoded to AAC

**Segments not updating:**
- Check disk space
- Verify write permissions to `public/streams/`
