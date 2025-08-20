import React from 'react';
import { Youtube, FileText } from 'lucide-react';

const Header = () => {
    return (
        <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                            <Youtube className="h-8 w-8 text-red-600" />
                            <FileText className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                YouTube Transcript Fetcher
                            </h1>
                            <p className="text-sm text-gray-600">
                                Get transcripts from any YouTube video
                            </p>
                        </div>
                    </div>

                    <nav className="hidden md:flex items-center space-x-6">
                        <a
                            href="#features"
                            className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
                        >
                            Features
                        </a>
                        <a
                            href="#how-it-works"
                            className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
                        >
                            How it Works
                        </a>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
                        >
                            GitHub
                        </a>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header; 