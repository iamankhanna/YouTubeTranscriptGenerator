# Project Structure

## Overview
This is a full-stack web application built with React (frontend) and Node.js/Express (backend) for fetching YouTube video transcripts.

## Directory Structure

```
youtube-transcript-fetcher/
├── 📁 client/                          # React frontend application
│   ├── 📁 public/                      # Static files
│   │   └── index.html                  # Main HTML file
│   ├── 📁 src/                         # Source code
│   │   ├── 📁 components/              # React components
│   │   │   ├── Header.js               # Application header with navigation
│   │   │   ├── Footer.js               # Application footer
│   │   │   ├── TranscriptFetcher.js    # Main component with form and logic
│   │   │   ├── SearchTranscript.js     # Search functionality component
│   │   │   └── TranscriptDisplay.js    # Transcript display component
│   │   ├── App.js                      # Main App component
│   │   ├── index.js                    # React entry point
│   │   └── index.css                   # Main CSS with Tailwind imports
│   ├── package.json                    # Frontend dependencies
│   ├── tailwind.config.js              # Tailwind CSS configuration
│   └── postcss.config.js               # PostCSS configuration
├── 📁 server/                          # Node.js backend
│   └── index.js                        # Express server with API endpoints
├── package.json                         # Backend dependencies and scripts
├── README.md                           # Project documentation
├── PROJECT_STRUCTURE.md                # This file
├── .gitignore                          # Git ignore patterns
├── start.sh                            # Development startup script
└── test-backend.js                     # Backend testing script
```

## Key Components

### Frontend (React)

#### TranscriptFetcher.js
- **Purpose**: Main component that orchestrates the entire application
- **Features**:
  - URL input form
  - API communication with backend
  - State management for transcript data
  - Error handling
  - Copy/download functionality

#### SearchTranscript.js
- **Purpose**: Search interface for filtering transcript content
- **Features**:
  - Real-time search input
  - Result count display
  - Clear search functionality

#### TranscriptDisplay.js
- **Purpose**: Renders the transcript content with timestamps
- **Features**:
  - Timestamp formatting (MM:SS or HH:MM:SS)
  - Search result highlighting
  - Individual segment actions (copy, play from time)
  - Responsive scrolling

#### Header.js & Footer.js
- **Purpose**: Application navigation and branding
- **Features**:
  - Responsive navigation
  - Feature links
  - Social media links

### Backend (Node.js/Express)

#### server/index.js
- **Purpose**: Main server file with API endpoints
- **Features**:
  - CORS support
  - YouTube URL parsing
  - Transcript fetching using youtube-captions-scraper
  - Error handling and validation
  - Production build serving

## API Endpoints

### GET /api/health
- **Purpose**: Health check endpoint
- **Response**: Server status information

### POST /api/transcript
- **Purpose**: Fetch transcript from YouTube video
- **Request Body**: `{ videoUrl: string }`
- **Response**: Transcript data with segments and metadata

## Styling

### Tailwind CSS
- **Configuration**: Custom color palette and animations
- **Components**: Pre-built button, input, and card styles
- **Responsive**: Mobile-first design approach

### Custom CSS
- **Scrollbars**: Custom webkit scrollbar styling
- **Animations**: Fade-in and slide-up effects
- **Transitions**: Smooth hover and focus states

## Development Scripts

### Root Level
- `npm run dev`: Start both frontend and backend in development mode
- `npm run server`: Start only the backend server
- `npm run install-all`: Install dependencies for both frontend and backend

### Frontend (client/)
- `npm start`: Start React development server
- `npm run build`: Build production version

## Dependencies

### Backend
- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **youtube-captions-scraper**: YouTube transcript extraction
- **axios**: HTTP client (for future features)

### Frontend
- **react**: UI library
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **axios**: HTTP client for API communication

## Development Workflow

1. **Setup**: Run `npm run install-all` to install all dependencies
2. **Development**: Run `npm run dev` to start both servers
3. **Backend Only**: Run `npm run server` for backend development
4. **Frontend Only**: Run `npm run client` for frontend development
5. **Testing**: Use `node test-backend.js` to test backend functionality

## Production Build

1. **Build Frontend**: `npm run build` (creates client/build/)
2. **Start Production**: Set `NODE_ENV=production` and start server
3. **Static Serving**: Backend automatically serves frontend build files

## Notes

- The application uses the `youtube-captions-scraper` library which doesn't require API keys
- All transcript data is fetched directly from YouTube's caption system
- The frontend is configured with a proxy to the backend during development
- Production builds serve the frontend as static files from the backend 