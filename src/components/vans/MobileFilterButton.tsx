'use client'

interface MobileFilterButtonProps {
    onClick?: () => void
}

export function MobileFilterButton({ onClick }: MobileFilterButtonProps) {
    return (
        <div className="search-filters-mobile">
            <div className="button button-square vehicle-filters" onClick={onClick}>
                <svg xmlns="http://www.w3.org/2000/svg" width="17.5" height="16.5" viewBox="0 0 17.5 16.5">
                    <g id="Group_7766" data-name="Group 7766" transform="translate(0.749 -3.75)">
                        <line
                            id="Line_162"
                            data-name="Line 162"
                            x2="15"
                            transform="translate(0.501 5)"
                            fill="none"
                            stroke="#fff"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                        />
                        <line
                            id="Line_163"
                            data-name="Line 163"
                            x2="9.501"
                            transform="translate(3.501 12)"
                            fill="none"
                            stroke="#fff"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                        />
                        <line
                            id="Line_164"
                            data-name="Line 164"
                            x2="3.501"
                            transform="translate(6.501 19)"
                            fill="none"
                            stroke="#fff"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                        />
                    </g>
                </svg>
                <span>Filter / Sort</span>
            </div>
        </div>
    )
}
