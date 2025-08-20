const express = require('express');
const cors = require('cors');
const { YoutubeTranscript } = require('youtube-transcript');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

// Test endpoint with sample transcript
app.get('/api/test-transcript', (req, res) => {
    const sampleTranscript = [
        {
            start: 0,
            duration: 5,
            text: "Hello and welcome to this sample video transcript."
        },
        {
            start: 5,
            duration: 4,
            text: "This is a test transcript to demonstrate the application functionality."
        },
        {
            start: 9,
            duration: 6,
            text: "You can search through this content and test all the features."
        },
        {
            start: 15,
            duration: 5,
            text: "The search functionality works with any text you type."
        },
        {
            start: 20,
            duration: 4,
            text: "Try copying segments or downloading the full transcript."
        }
    ];

    res.json({
        success: true,
        videoId: 'sample-video',
        transcript: sampleTranscript,
        totalSegments: sampleTranscript.length
    });
});

// Transcript fetching endpoint
app.post('/api/transcript', async (req, res) => {
    try {
        const { videoUrl } = req.body;

        if (!videoUrl) {
            return res.status(400).json({
                error: 'Video URL is required'
            });
        }

        // Extract video ID from YouTube URL
        const videoId = extractVideoId(videoUrl);

        if (!videoId) {
            return res.status(400).json({
                error: 'Invalid YouTube URL'
            });
        }

        // Fetch transcript using youtube-transcript library
        let transcript;
        try {
            transcript = await YoutubeTranscript.fetchTranscript(videoId, { lang: 'en' });
        } catch (error) {
            try {
                // If English fails, try to get any available transcript
                transcript = await YoutubeTranscript.fetchTranscript(videoId);
            } catch (fallbackError) {
                throw new Error('No transcript available for this video. The video may not have captions enabled.');
            }
        }

        if (!transcript || transcript.length === 0) {
            return res.status(404).json({
                error: 'No transcript available for this video'
            });
        }

        // Format transcript data
        const formattedTranscript = transcript.map(item => ({
            start: item.offset / 1000, // Convert milliseconds to seconds
            duration: item.duration / 1000, // Convert milliseconds to seconds
            text: item.text
        }));

        res.json({
            success: true,
            videoId,
            transcript: formattedTranscript,
            totalSegments: formattedTranscript.length
        });

    } catch (error) {
        console.error('Error fetching transcript:', error);
        res.status(500).json({
            error: 'Failed to fetch transcript',
            details: error.message
        });
    }
});



// Helper function to extract video ID from YouTube URL
function extractVideoId(url) {
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
        /youtube\.com\/v\/([^&\n?#]+)/,
        /youtube\.com\/watch\?.*&v=([^&\n?#]+)/
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) {
            return match[1];
        }
    }

    return null;
}

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../client/build')));

    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
    });
}

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
}); 