import { useState, useEffect } from 'react';
import { Search as SearchIcon, Loader2, X, AlertCircle } from 'lucide-react';
import useDebounce from '../hooks/useDebounce';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

function Search() {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState(null);

    // Debounce search term so that it only gives us latest value ...
    // ... if searchTerm has not been updated within last 500ms.
    // The goal is to only have the API call fire when user stops typing ...
    // ... so that we aren't hitting our API rapidly.
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    // Effect for API call
    useEffect(
        () => {
            if (debouncedSearchTerm) {
                setIsSearching(true);
                setError(null);

                const fetchResults = async () => {
                    try {
                        // We use a mock API, filtering by name or username
                        // In a real app, this query would be sent to the backend
                        const response = await fetch(`${API_URL}`);

                        if (!response.ok) {
                            throw new Error(`HTTP error! status: ${response.status}`);
                        }
                        const data = await response.json();

                        // Simulate server-side filtering
                        const filteredData = data.filter(user =>
                            user.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                            user.username.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                            user.email.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
                        );

                        setResults(filteredData);
                    } catch (e) {
                        setError(e.message || 'Something went wrong');
                        setResults([]);
                    } finally {
                        setIsSearching(false);
                    }
                };

                fetchResults();
            } else {
                setResults([]);
                setIsSearching(false);
                setError(null);
            }
        },
        [debouncedSearchTerm] // Only call effect if debounced search term changes
    );

    const clearSearch = () => {
        setSearchTerm('');
        setResults([]);
    }

    return (
        <div className="search-container">
            <div className="search-header">
                <h2>Find Users</h2>
                <p>Search by name, username or email</p>
            </div>

            <div className="search-input-wrapper">
                <div className="search-icon">
                    <SearchIcon size={20} />
                </div>

                <input
                    type="text"
                    className="search-input"
                    placeholder="Start typing..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <div className="search-actions">
                    {isSearching && (
                        <Loader2 className="spinner" size={20} />
                    )}
                    {!isSearching && searchTerm && (
                        <button
                            onClick={clearSearch}
                            className="clear-button"
                            aria-label="Clear search"
                        >
                            <X size={20} />
                        </button>
                    )}
                </div>
            </div>

            <div className="search-results-container">
                {error && (
                    <div className="error-state">
                        <AlertCircle size={24} />
                        <p>{error}</p>
                    </div>
                )}

                {isSearching && results.length === 0 && !error && (
                    <div className="loading-state">
                        <div className="shimmer-wrapper">
                            <div className="shimmer-line"></div>
                            <div className="shimmer-line short"></div>
                        </div>
                        <div className="shimmer-wrapper">
                            <div className="shimmer-line"></div>
                            <div className="shimmer-line short"></div>
                        </div>
                    </div>
                )}

                {!isSearching && searchTerm && results.length === 0 && !error && (
                    <div className="empty-state">
                        <p>No results found for "{searchTerm}"</p>
                    </div>
                )}

                {!isSearching && results.length > 0 && !error && (
                    <ul className="results-list">
                        {results.map((result) => (
                            <li key={result.id} className="result-item test">
                                <div className="result-avatar">
                                    {result.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="result-details">
                                    <h3>{result.name}</h3>
                                    <p className="username">@{result.username}</p>
                                    <p className="email">{result.email}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default Search;
