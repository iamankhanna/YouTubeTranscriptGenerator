# Usage Examples

## Getting Started

1. **Install Dependencies**
   ```bash
   npm run install-all
   ```

2. **Start Development Servers**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

## Sample YouTube URLs for Testing

### Educational Content
- **TED Talk**: `https://www.youtube.com/watch?v=8jPQjjsBbIc`
- **Khan Academy**: `https://www.youtube.com/watch?v=W8A0Oa6aHvE`
- **MIT OpenCourseWare**: `https://www.youtube.com/watch?v=7TJa6mQR7PI`

### Entertainment
- **Comedy**: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- **Music**: `https://www.youtube.com/watch?v=9bZkp7q19f0`
- **Gaming**: `https://www.youtube.com/watch?v=jNQXAC9IVRw`

### News & Information
- **BBC News**: `https://www.youtube.com/watch?v=9Auq9mptxFg`
- **Vox**: `https://www.youtube.com/watch?v=8W-yLr9YkzI`

## Features to Try

### 1. Basic Transcript Fetching
1. Copy any YouTube URL from above
2. Paste it in the input field
3. Click "Fetch Transcript"
4. Wait for the transcript to load

### 2. Search Functionality
1. After fetching a transcript, use the search box
2. Type keywords to find specific content
3. See real-time filtering results
4. Clear search to show all content

### 3. Transcript Actions
- **Copy Segment**: Hover over any transcript segment and click the copy icon
- **Play from Time**: Click the play button to open YouTube at that timestamp
- **Copy All**: Use the "Copy" button to copy the entire transcript
- **Download**: Use the "Download" button to save as a text file

### 4. Responsive Design
- Test on different screen sizes
- Try the mobile navigation
- Check the responsive transcript display

## API Testing

### Test Backend Health
```bash
curl http://localhost:5000/api/health
```

### Test Transcript Endpoint
```bash
curl -X POST http://localhost:5000/api/transcript \
  -H "Content-Type: application/json" \
  -d '{"videoUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"}'
```

### Using the Test Script
```bash
node test-backend.js
```

## Troubleshooting

### Common Issues

1. **"No transcript available"**
   - Some videos don't have captions/transcripts
   - Try videos with auto-generated captions
   - Educational content usually has better transcript availability

2. **"Invalid YouTube URL"**
   - Make sure the URL is a valid YouTube video link
   - Supported formats:
     - `https://www.youtube.com/watch?v=VIDEO_ID`
     - `https://youtu.be/VIDEO_ID`
     - `https://www.youtube.com/embed/VIDEO_ID`

3. **Backend Connection Error**
   - Ensure the backend server is running (`npm run server`)
   - Check if port 5000 is available
   - Verify CORS settings

4. **Frontend Not Loading**
   - Ensure the React dev server is running (`npm run client`)
   - Check if port 3000 is available
   - Clear browser cache if needed

### Performance Tips

1. **Long Transcripts**: Very long videos may take longer to process
2. **Search Performance**: Search works best with shorter queries
3. **Browser Memory**: Large transcripts may use significant browser memory

## Advanced Usage

### Custom Styling
- Modify `client/src/index.css` for custom styles
- Update `client/tailwind.config.js` for theme changes
- Add new components in `client/src/components/`

### Backend Extensions
- Add new API endpoints in `server/index.js`
- Implement rate limiting for production use
- Add authentication if needed
- Extend with YouTube Data API for additional features

### Production Deployment
1. Build the frontend: `npm run build`
2. Set environment variables: `NODE_ENV=production`
3. Start the server: `npm run server`
4. The backend will serve the built frontend files

## Browser Compatibility

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile**: iOS Safari, Chrome Mobile
- **Features**: Requires JavaScript enabled
- **APIs**: Uses Clipboard API for copy functionality 