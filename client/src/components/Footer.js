import React from 'react';
import { Github, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 mt-16">
            <div className="container mx-auto px-4 py-8">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* About */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                            YouTube Transcript Fetcher
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            A powerful tool to extract and analyze transcripts from YouTube videos.
                            Perfect for content creators, researchers, and anyone who needs to work with video content.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a
                                    href="#features"
                                    className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
                                >
                                    Features
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#how-it-works"
                                    className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
                                >
                                    How It Works
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://github.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
                                >
                                    GitHub Repository
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Social */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Connect</h3>
                        <div className="space-y-3">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
                            >
                                <Github className="h-5 w-5" />
                                <span className="text-sm">View on GitHub</span>
                            </a>
                            <p className="text-sm text-gray-600">
                                Made with <Heart className="h-4 w-4 text-red-500 inline" /> for the community
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 mt-8 pt-6 text-center">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} YouTube Transcript Fetcher. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                        This tool is for educational and research purposes only.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer; 