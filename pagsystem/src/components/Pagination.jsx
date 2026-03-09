import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    // Generate an array of page numbers based on totalPages
    const getPageNumbers = () => {
        const pages = [];

        // For large totalPages, we would typically implement ellipses here. 
        // Given the simplicity, we'll implement a sliding window around the current page
        // Show max 5 pages at a time: current-2, current-1, current, current+1, current+2
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            let startPage = Math.max(1, currentPage - 2);
            let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

            if (endPage - startPage < maxVisiblePages - 1) {
                startPage = Math.max(1, endPage - maxVisiblePages + 1);
            }

            for (let i = startPage; i <= endPage; i++) {
                pages.push(i);
            }
        }

        return pages;
    };

    const pages = getPageNumbers();

    if (totalPages <= 1) return null;

    return (
        <div className="pagination-container">
            <button
                className="page-btn nav-btn"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                Prev
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    className={`page-btn ${page === currentPage ? 'active' : ''}`}
                    onClick={() => onPageChange(page)}
                >
                    {page}
                </button>
            ))}

            <button
                className="page-btn nav-btn"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
