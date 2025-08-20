import React, { useState } from 'react';
import TranscriptFetcher from './components/TranscriptFetcher';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <Header />
            <main className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <TranscriptFetcher />
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default App; 