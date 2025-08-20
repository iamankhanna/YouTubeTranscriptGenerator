import React from 'react';
import { Search, X } from 'lucide-react';

const SearchTranscript = ({ searchQuery, onSearchChange, totalSegments, filteredCount }) => {
    const handleClearSearch = () => {
        onSearchChange('');
    };

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Search Transcript</h3>
                <div className="text-sm text-gray-600">
                    {searchQuery ? (
                        <span>
                            Showing {filteredCount} of {totalSegments} segments
                        </span>
                    ) : (
                        <span>{totalSegments} total segments</span>
                    )}
                </div>
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search within the transcript..."
                    className="input-field pl-10 pr-10"
                />
                {searchQuery && (
                    <button
                        onClick={handleClearSearch}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                        <X className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors duration-200" />
                    </button>
                )}
            </div>

            {searchQuery && (
                <div className="mt-3 text-sm text-gray-600">
                    {filteredCount === 0 ? (
                        <span className="text-red-600">
                            No results found for "{searchQuery}"
                        </span>
                    ) : (
                        <span>
                            Found {filteredCount} result{filteredCount !== 1 ? 's' : ''} for "{searchQuery}"
                        </span>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchTranscript; 