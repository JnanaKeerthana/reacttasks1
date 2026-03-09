export default function SearchBar({ query, setQuery }) {
    return (
        <div className="search-container">
            <input
                type="text"
                className="search-input"
                placeholder="Search for products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
                <button
                    className="clear-btn"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                >
                    &times;
                </button>
            )}
        </div>
    );
}
