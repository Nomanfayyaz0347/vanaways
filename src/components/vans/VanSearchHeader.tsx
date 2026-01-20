'use client'

interface VanSearchHeaderProps {
    title: string
    description?: string
    backgroundImage?: string
    benefits?: string[]
    className?: string
}

export function VanSearchHeader({ title, description, backgroundImage, benefits, className }: VanSearchHeaderProps) {
    const handleReadMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault()
        const descriptionEl = e.currentTarget.closest('.header-content')?.querySelector('.header-description')
        if (descriptionEl) {
            descriptionEl.classList.toggle('expanded')
        }
    }

    return (
        <div className="search-heading below-laptop">
            <section className="nav-strip nav-strip--contact full-header-intro">
                <div className="nav-strip-grid">
                    <div className={`nav-strip-grid-item nav-strip-grid-item--short nav-strip-grid-item--road ${className || ''}`}>
                        {backgroundImage && (
                            <div
                                className="nav-strip-grid-item-bg nav-strip-grid-item-bg--no-mobile"
                                style={{ backgroundImage: `url('${backgroundImage}')` }}
                            />
                        )}
                        <div className="nav-strip-grid-item-content header-content">
                            <h1>{title}</h1>
                            {description && (
                                <>
                                    <div className="header-description">
                                        <p>{description}</p>
                                    </div>
                                    <div className="show-more-wrapper">
                                        <a href="#" className="show-more text-link" id="show-more" onClick={handleReadMore}>
                                            <span>Read more</span>
                                        </a>
                                    </div>
                                </>
                            )}

                            {benefits && benefits.length > 0 && (
                                <div className="header-benefits">
                                    <p className="benefits-intro" style={{ padding: '1rem 0' }}>
                                        Vanaways will not be beaten on price or customer service and offer the following on all new vans:
                                    </p>
                                    <ul className="benefits-list">
                                        {benefits.map((benefit, index) => (
                                            <li key={index}>
                                                <span className="checkmark"></span>
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
