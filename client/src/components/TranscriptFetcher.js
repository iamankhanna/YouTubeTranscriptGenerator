import React, { useState } from 'react';
import axios from 'axios';
import { Youtube, Search, AlertCircle, CheckCircle, Loader2, FileText } from 'lucide-react';
import TranscriptDisplay from './TranscriptDisplay';
import SearchTranscript from './SearchTranscript';

const TranscriptFetcher = () => {
    const [videoUrl, setVideoUrl] = useState('');
    const [transcript, setTranscript] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!videoUrl.trim()) {
            setError('Please enter a YouTube URL');
            return;
        }

        setLoading(true);
        setError(null);
        setTranscript(null);
        setSearchQuery('');

        try {
            const response = await axios.post('/api/transcript', { videoUrl: videoUrl.trim() });
            setTranscript(response.data);
        } catch (err) {
            const errorMessage = err.response?.data?.error || 'Failed to fetch transcript';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };



    const filteredTranscript = transcript && searchQuery
        ? transcript.transcript.filter(segment =>
            segment.text.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : transcript?.transcript || [];

    return (
        <div className="space-y-6">
            {/* Hero Section */}
            <div className="text-center space-y-4">
                <div className="flex justify-center">
                    <div className="bg-gradient-to-r from-red-500 to-blue-600 p-3 rounded-full">
                        <Youtube className="h-8 w-8 text-white" />
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-gray-900">
                    Get YouTube Video Transcripts
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Simply paste a YouTube video URL and get the complete transcript instantly.
                    Perfect for research, note-taking, and content analysis.
                </p>
            </div>

            {/* URL Input Form */}
            <div className="card">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="videoUrl" className="block text-sm font-medium text-gray-700 mb-2">
                            YouTube Video URL
                        </label>
                        <div className="flex space-x-3">
                            <input
                                type="url"
                                id="videoUrl"
                                value={videoUrl}
                                onChange={(e) => setVideoUrl(e.target.value)}
                                placeholder="https://www.youtube.com/watch?v=..."
                                className="input-field flex-1"
                                disabled={loading}
                            />
                            <button
                                type="submit"
                                disabled={loading || !videoUrl.trim()}
                                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        <span>Fetching...</span>
                                    </>
                                ) : (
                                    <>
                                        <Search className="h-4 w-4" />
                                        <span>Fetch Transcript</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            {/* Error Display */}
            {error && (
                <div className="card bg-red-50 border-red-200">
                    <div className="flex items-center space-x-3">
                        <AlertCircle className="h-5 w-5 text-red-600" />
                        <div>
                            <h3 className="text-sm font-medium text-red-800">Error</h3>
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Success Message */}
            {transcript && !error && (
                <div className="card bg-green-50 border-green-200">
                    <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                            <h3 className="text-sm font-medium text-green-800">Transcript Retrieved!</h3>
                            <p className="text-sm text-green-700">
                                Found {transcript.totalSegments} transcript segments
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Search Transcript */}
            {transcript && (
                <SearchTranscript
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    totalSegments={transcript.totalSegments}
                    filteredCount={filteredTranscript.length}
                />
            )}

            {/* Transcript Display */}
            {transcript && (
                <TranscriptDisplay
                    transcript={filteredTranscript}
                    searchQuery={searchQuery}
                    videoId={transcript.videoId}
                />
            )}

            {/* Features Section */}
            <div id="features" className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Features</h3>
                <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-4">
                        <div className="bg-blue-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                            <Search className="h-6 w-6 text-blue-600" />
                        </div>
                        <h4 className="font-medium text-gray-900">Instant Fetching</h4>
                        <p className="text-sm text-gray-600">Get transcripts in seconds</p>
                    </div>
                    <div className="text-center p-4">
                        <div className="bg-green-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                            <FileText className="h-6 w-6 text-green-600" />
                        </div>
                        <h4 className="font-medium text-gray-900">Smart Search</h4>
                        <p className="text-sm text-gray-600">Find specific content quickly</p>
                    </div>
                    <div className="text-center p-4">
                        <div className="bg-purple-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                            <FileText className="h-6 w-6 text-purple-600" />
                        </div>
                        <h4 className="font-medium text-gray-900">Easy Export</h4>
                        <p className="text-sm text-gray-600">Copy or download transcripts</p>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div id="how-it-works" className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">How It Works</h3>
                <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                        <div className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium flex-shrink-0">
                            1
                        </div>
                        <div>
                            <h4 className="font-medium text-gray-900">Paste YouTube URL</h4>
                            <p className="text-sm text-gray-600">Copy any YouTube video URL and paste it in the input field above.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <div className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium flex-shrink-0">
                            2
                        </div>
                        <div>
                            <h4 className="font-medium text-gray-900">Fetch Transcript</h4>
                            <p className="text-sm text-gray-600">Click "Fetch Transcript" and wait for the transcript to be retrieved.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <div className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium flex-shrink-0">
                            3
                        </div>
                        <div>
                            <h4 className="font-medium text-gray-900">Search & Export</h4>
                            <p className="text-sm text-gray-600">Search within the transcript, copy text, or download as a file.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TranscriptFetcher; 