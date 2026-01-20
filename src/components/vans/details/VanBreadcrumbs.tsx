
import React from 'react'

interface VanBreadcrumbsProps {
    make: string
    model: string
    variant: string
}

export const VanBreadcrumbs: React.FC<VanBreadcrumbsProps> = ({ make, model, variant }) => {
    return (
        <div className="breadcrumbs ctr breadcrumbs--light">
            <ul className="layout inline-list breadcrumbs-list" aria-labelledby="breadcrumbMenu">
                <li><a href="/">Van Sales</a></li>
                <li><a href={`/vans/${make.toLowerCase()}`}>{make}</a></li>
                <li><a href={`/vans/${make.toLowerCase()}/${model.toLowerCase()}`}>{model}</a></li>
                <li><span>{variant}</span></li>
            </ul>
            <ul className="layout inline-list breadcrumbs-list breadcrumbs-list-previous" aria-labelledby="breadcrumbMenu">
                <li><a href="/vans">Previous</a></li>
            </ul>
        </div>
    )
}
