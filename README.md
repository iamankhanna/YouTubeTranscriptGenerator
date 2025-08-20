# YouTube Transcript Fetcher Web App

## Overview

This web app retrieves and displays the transcript of any public YouTube video. Users input a YouTube video URL, and the transcript (if available) is fetched and displayed.

## Features

- 🎥 Fetch transcripts from any public YouTube video
- 🔍 Search within transcripts
- 📱 Responsive design with modern UI
- ⚡ Fast and efficient transcript retrieval
- 🎨 Beautiful interface with Tailwind CSS

## Tech Stack

- **Frontend:** React.js, Tailwind CSS
- **Backend:** Node.js, Express.js
- **YouTube Integration:** youtube-captions-scraper

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd youtube-transcript-fetcher
```

2. Install dependencies:
```bash
npm run install-all
```

3. Create a `.env` file in the root directory (optional, for future API key support):
```bash
touch .env
```

4. Start the development servers:
```bash
npm run dev
```

This will start both the backend server (port 5000) and frontend client (port 3000).

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Paste a YouTube video URL in the input field
3. Click "Fetch Transcript" to retrieve the video transcript
4. Use the search functionality to find specific content within the transcript

## API Endpoints

- `POST /api/transcript` - Fetch transcript from YouTube video URL
- `GET /api/health` - Health check endpoint

## Project Structure

```
youtube-transcript-fetcher/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js         # Main App component
│   │   └── index.js       # Entry point
│   ├── public/            # Static files
│   └── package.json       # Frontend dependencies
├── server/                 # Node.js backend
│   ├── index.js           # Express server
│   └── routes/            # API routes
├── package.json            # Backend dependencies
└── README.md              # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details 