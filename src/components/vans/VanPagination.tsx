import Link from 'next/link'

interface VanPaginationProps {
    currentPage: number
    totalPages: number
    totalResults: number
    perPage?: number
    baseUrl?: string
}

export function VanPagination({
    currentPage = 1,
    totalPages = 1,
    totalResults = 0,
    perPage = 30,
    baseUrl = '',
}: VanPaginationProps) {
    const startResult = (currentPage - 1) * perPage + 1
    const endResult = Math.min(currentPage * perPage, totalResults)

    const getPageUrl = (page: number) => {
        if (!baseUrl) return `?page=${page}`
        return `${baseUrl}?page=${page}`
    }

    return (
        <div className="pagination-holder">
            <div>
                Showing {startResult} - {endResult} of {totalResults}
            </div>
            <ul className="pagination">
                {/* Previous Button */}
                {currentPage === 1 ? (
                    <li className="page-item disabled">
                        <span className="page-link inactive">&lt;</span>
                    </li>
                ) : (
                    <li className="page-item">
                        <Link className="page-link" href={getPageUrl(currentPage - 1)} rel="prev">
                            &lt;
                        </Link>
                    </li>
                )}

                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <li key={page} className={`page-item ${page === currentPage ? 'active' : ''}`}>
                        {page === currentPage ? (
                            <span className="page-link active">{page}</span>
                        ) : (
                            <Link className="page-link" href={getPageUrl(page)}>
                                {page}
                            </Link>
                        )}
                    </li>
                ))}

                {/* Next Button */}
                {currentPage === totalPages ? (
                    <li className="page-item disabled">
                        <span className="page-link inactive">&gt;</span>
                    </li>
                ) : (
                    <li className="page-item">
                        <Link className="page-link" href={getPageUrl(currentPage + 1)} rel="next">
                            &gt;
                        </Link>
                    </li>
                )}
            </ul>
        </div>
    )
}
