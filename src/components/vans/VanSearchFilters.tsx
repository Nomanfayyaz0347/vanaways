'use client'

import Link from 'next/link'
import { useState } from 'react'

interface VanSearchFiltersProps {
    onSortChange?: (sortBy: string) => void
}

export function VanSearchFilters({ onSortChange }: VanSearchFiltersProps) {
    const [sortBy, setSortBy] = useState('offers')

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value
        setSortBy(value)
        onSortChange?.(value)
    }

    return (
        <div className="search-filters">
            <div className="search-results-form-terms">
                <Link className="form-group" data-type="radio" href="/vans/special-offers">
                    <label htmlFor="special" className="checkbox-label">
                        <span className="checkbox-wrapper">
                            <input
                                className="form-control"
                                id="special_offers"
                                data-module="Van.Size"
                                name="special"
                                type="checkbox"
                                value="special"
                            />
                            <span className="checkmark checkmark-red"></span>
                            <span>Special Offers Only</span>
                        </span>
                    </label>
                </Link>
                <Link className="form-group" data-type="radio" href="/vans/stock">
                    <label htmlFor="in_stock" className="checkbox-label">
                        <span className="checkbox-wrapper">
                            <input
                                className="form-control"
                                id="in_stock"
                                data-module="Van.Size"
                                name="stock"
                                type="checkbox"
                                value="stock"
                            />
                            <span className="checkmark"></span>
                            <span>In Stock Only</span>
                        </span>
                    </label>
                </Link>
            </div>

            <div className="form-group sort-by">
                <label htmlFor="order" className="visuallyhidden">
                    Sort By
                </label>
                <select
                    className="form-control select-css"
                    id="search-sorter"
                    data-profile="12"
                    name="order"
                    value={sortBy}
                    onChange={handleSortChange}
                >
                    <option value="offers">Sort by Special Offers</option>
                    <option value="stock">Sort by In Stock</option>
                    <option value="price_asc">Sort by Price (Low-High)</option>
                    <option value="price_desc">Sort by Price (High-Low)</option>
                </select>
            </div>
        </div>
    )
}
