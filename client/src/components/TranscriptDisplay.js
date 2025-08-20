import React from 'react';
import { Clock, Play, Copy, Download } from 'lucide-react';

const TranscriptDisplay = ({ transcript, searchQuery, videoId }) => {
    const handleCopyTranscript = async () => {
        if (!transcript) return;

        const fullText = transcript.map(segment => segment.text).join(' ');

        try {
            await navigator.clipboard.writeText(fullText);
            // You could add a toast notification here
        } catch (err) {
            console.error('Failed to copy transcript:', err);
        }
    };

    const handleDownloadTranscript = () => {
        if (!transcript) return;

        const fullText = transcript.map(segment => segment.text).join(' ');
        const blob = new Blob([fullText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transcript-${videoId}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);

        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    };

    const highlightSearchQuery = (text, query) => {
        if (!query) return text;

        const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        const parts = text.split(regex);

        return parts.map((part, index) =>
            regex.test(part) ? (
                <mark key={index} className="bg-yellow-200 px-1 rounded">
                    {part}
                </mark>
            ) : part
        );
    };

    const handleCopySegment = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            // You could add a toast notification here
        } catch (err) {
            console.error('Failed to copy segment:', err);
        }
    };

    const handlePlayFromTime = (startTime) => {
        const videoUrl = `https://www.youtube.com/watch?v=${videoId}&t=${Math.floor(startTime)}`;
        window.open(videoUrl, '_blank');
    };

    if (!transcript || transcript.length === 0) {
        return (
            <div className="card text-center py-8">
                <p className="text-gray-500">No transcript content to display.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Full Transcript Text Window */}
            <div className="card">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Full Transcript Text</h3>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => handleCopyTranscript()}
                            className="btn-secondary flex items-center space-x-2 text-sm"
                        >
                            <Copy className="h-4 w-4" />
                            <span>Copy All</span>
                        </button>
                        <button
                            onClick={() => handleDownloadTranscript()}
                            className="btn-primary flex items-center space-x-2 text-sm"
                        >
                            <Download className="h-4 w-4" />
                            <span>Download</span>
                        </button>
                    </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="max-h-64 overflow-y-auto custom-scrollbar">
                        <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                            {transcript.map((segment, index) => (
                                <span key={index}>
                                    {highlightSearchQuery(segment.text, searchQuery)}
                                    {index < transcript.length - 1 ? ' ' : ''}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Detailed Transcript Segments */}
            <div className="card">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Transcript Segments</h3>
                    <div className="text-sm text-gray-600">
                        {transcript.length} segment{transcript.length !== 1 ? 's' : ''}
                    </div>
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                    {transcript.map((segment, index) => (
                        <div
                            key={index}
                            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 group"
                        >
                            {/* Timestamp */}
                            <div className="flex items-center space-x-2 text-sm text-gray-500 min-w-0">
                                <Clock className="h-4 w-4 flex-shrink-0" />
                                <span className="font-mono">{formatTime(segment.start)}</span>
                            </div>

                            {/* Text Content */}
                            <div className="flex-1 min-w-0">
                                <p className="text-gray-900 leading-relaxed">
                                    {highlightSearchQuery(segment.text, searchQuery)}
                                </p>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <button
                                    onClick={() => handlePlayFromTime(segment.start)}
                                    className="p-1 text-gray-400 hover:text-blue-600 transition-colors duration-200"
                                    title="Play from this time"
                                >
                                    <Play className="h-4 w-4" />
                                </button>
                                <button
                                    onClick={() => handleCopySegment(segment.text)}
                                    className="p-1 text-gray-400 hover:text-green-600 transition-colors duration-200"
                                    title="Copy segment"
                                >
                                    <Copy className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {transcript.length === 0 && searchQuery && (
                    <div className="text-center py-8 text-gray-500">
                        <p>No transcript segments match your search query.</p>
                        <p className="text-sm">Try adjusting your search terms.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TranscriptDisplay; 