'use client'

import { useState, useEffect } from 'react'

interface VanFiltersProps {
    manufacturers?: Array<{
        id: number
        name: string
        slug: string
        models?: Array<{ id: number; name: string; slug: string }>
    }>
    onFilterChange?: (filters: FilterState) => void
}

interface FilterState {
    manufacturer?: string
    model?: string
    bodyType?: string
    transmission?: string
    budget?: string
    fuelType?: string
}

const BODY_TYPES = [
    'Pickup',
    'Luton',
    'Low Loaders',
    'Car Derived Van',
    'Combi Van',
    'Curtain Side',
    'Double Cab Dropside',
    'Double Cab Tipper',
    'Panel Van Large',
    'Panel Van Medium',
    'Panel Van Small',
    'Single Cab Dropside',
    'Single Cab Tipper',
]

const BUDGET_RANGES = [
    { label: 'Any', value: '' },
    { label: '< £200', value: '0-200' },
    { label: '£200 - £300', value: '200-300' },
    { label: '£300 - £400', value: '300-400' },
    { label: '£400 - £500', value: '400-500' },
    { label: '£500 +', value: '500+' },
]

const FUEL_TYPES = [
    { label: 'Any', value: '' },
    { label: 'Diesel', value: 'Diesel' },
    { label: 'Electric', value: 'Electric' },
    { label: 'Hybrid', value: 'Hybrid' },
    { label: 'Petrol', value: 'Petrol' },
]

const MANUFACTURERS = [
    {
        id: 43,
        name: 'BYD',
        slug: 'byd',
        models: []
    },
    {
        id: 2,
        name: 'Citroën',
        slug: 'citroen',
        models: [
            { id: 201, name: 'Berlingo', slug: 'berlingo' },
            { id: 202, name: 'Dispatch', slug: 'dispatch' },
            { id: 203, name: 'Relay', slug: 'relay' },
        ]
    },
    {
        id: 3,
        name: 'DACIA',
        slug: 'dacia',
        models: []
    },
    {
        id: 58,
        name: 'FARIZON',
        slug: 'farizon',
        models: []
    },
    {
        id: 5,
        name: 'Fiat',
        slug: 'fiat',
        models: [
            { id: 501, name: 'Doblo', slug: 'doblo' },
            { id: 502, name: 'Ducato', slug: 'ducato' },
        ]
    },
    {
        id: 6,
        name: 'Ford',
        slug: 'ford',
        models: [
            { id: 601, name: 'Transit', slug: 'transit' },
            { id: 602, name: 'Transit Custom', slug: 'transit-custom' },
            { id: 603, name: 'Transit Connect', slug: 'transit-connect' },
            { id: 604, name: 'Ranger', slug: 'ranger' },
        ]
    },
    {
        id: 7,
        name: 'Fuso',
        slug: 'fuso',
        models: []
    },
    {
        id: 10,
        name: 'Isuzu',
        slug: 'isuzu',
        models: []
    },
    {
        id: 11,
        name: 'Isuzu Trucks',
        slug: 'isuzu-trucks',
        models: []
    },
    {
        id: 12,
        name: 'Iveco',
        slug: 'iveco',
        models: [
            { id: 1201, name: 'Daily', slug: 'daily' },
        ]
    },
    {
        id: 56,
        name: 'KGM',
        slug: 'kgm',
        models: []
    },
    {
        id: 60,
        name: 'KIA',
        slug: 'kia',
        models: []
    },
    {
        id: 13,
        name: 'Land Rover',
        slug: 'land-rover',
        models: []
    },
    {
        id: 15,
        name: 'MAN',
        slug: 'man',
        models: []
    },
    {
        id: 29,
        name: 'Maxus',
        slug: 'maxus',
        models: [
            { id: 2901, name: 'Deliver 9', slug: 'deliver-9' },
            { id: 2902, name: 'eDeliver 3', slug: 'edeliver-3' },
            { id: 2903, name: 'eDeliver 9', slug: 'edeliver-9' },
        ]
    },
    {
        id: 17,
        name: 'Mercedes-Benz',
        slug: 'mercedes-benz',
        models: [
            { id: 1701, name: 'Sprinter', slug: 'sprinter' },
            { id: 1702, name: 'Vito', slug: 'vito' },
            { id: 1703, name: 'Citan', slug: 'citan' },
        ]
    },
    {
        id: 19,
        name: 'Nissan',
        slug: 'nissan',
        models: [
            { id: 1901, name: 'Primastar', slug: 'primastar' },
            { id: 1902, name: 'Interstar', slug: 'interstar' },
        ]
    },
    {
        id: 20,
        name: 'Peugeot',
        slug: 'peugeot',
        models: [
            { id: 2001, name: 'Partner', slug: 'partner' },
            { id: 2002, name: 'Expert', slug: 'expert' },
            { id: 2003, name: 'Boxer', slug: 'boxer' },
        ]
    },
    {
        id: 22,
        name: 'Renault',
        slug: 'renault',
        models: [
            { id: 2201, name: 'Kangoo', slug: 'kangoo' },
            { id: 2202, name: 'Trafic', slug: 'trafic' },
            { id: 2203, name: 'Master', slug: 'master' },
        ]
    },
    {
        id: 30,
        name: 'SUZUKI',
        slug: 'suzuki',
        models: []
    },
    {
        id: 25,
        name: 'Toyota',
        slug: 'toyota',
        models: [
            { id: 2501, name: 'Proace', slug: 'proace' },
            { id: 2502, name: 'Proace City', slug: 'proace-city' },
            { id: 2503, name: 'Hilux', slug: 'hilux' },
        ]
    },
    {
        id: 26,
        name: 'Vauxhall',
        slug: 'vauxhall',
        models: [
            { id: 2601, name: 'Combo', slug: 'combo' },
            { id: 2602, name: 'Vivaro', slug: 'vivaro' },
            { id: 2603, name: 'Movano', slug: 'movano' },
        ]
    },
    {
        id: 27,
        name: 'Volkswagen',
        slug: 'volkswagen',
        models: [
            { id: 2701, name: 'Caddy', slug: 'caddy' },
            { id: 2702, name: 'Transporter', slug: 'transporter' },
            { id: 2703, name: 'Crafter', slug: 'crafter' },
        ]
    },
]

export function VanFilters({ manufacturers = MANUFACTURERS, onFilterChange }: VanFiltersProps) {
    const [filters, setFilters] = useState<FilterState>({})
    // All filters closed by default
    const [openAccordions, setOpenAccordions] = useState<Set<string>>(new Set())

    // Debug: Log when filters change
    useEffect(() => {
        console.log('🔍 Filter state changed:', filters)
        if (filters.manufacturer) {
            const selectedMfr = manufacturers.find(m => m.id.toString() === filters.manufacturer)
            console.log('📦 Selected manufacturer:', selectedMfr)
            console.log('🚗 Models available:', selectedMfr?.models)
        }
    }, [filters, manufacturers])

    const toggleAccordion = (name: string) => {
        const newSet = new Set(openAccordions)
        if (newSet.has(name)) {
            newSet.delete(name)
        } else {
            newSet.add(name)
        }
        setOpenAccordions(newSet)
    }

    const handleFilterChange = (filterName: keyof FilterState, value: string) => {
        const newFilters = { ...filters, [filterName]: value }
        setFilters(newFilters)
        onFilterChange?.(newFilters)
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onFilterChange?.(filters)
    }

    return (
        <div className="sidebar">
            <div className="search-results-form">
                <form className="form search-form" onSubmit={handleSubmit}>
                    <input type="hidden" id="search-type" name="search-type" value="van" />
                    <input name="search_type" type="hidden" value="van" />
                    <input name="manufacturer_redirect" type="hidden" value="false" />

                    <div className="search-results-form-search">
                        <h2>Refine Search</h2>

                        {/* Manufacturer Filter */}
                        <div
                            className={`form-group mobile-accordion mobile-accordion--desktop no-close no-scroll ${openAccordions.has('manufacturer') ? 'active' : ''
                                }`}
                            data-field="make"
                            data-type="radio"
                        >
                            <label
                                htmlFor="make"
                                className="mobile-accordion-header"
                                onClick={() => toggleAccordion('manufacturer')}
                            >
                                <span className="label-text">Manufacturer</span>
                                <span className="caret"></span>
                            </label>

                            <div
                                className="mobile-accordion-wrapper accordion-scroll"
                                id="make-wrapper"
                                style={{
                                    display: openAccordions.has('manufacturer') ? 'block' : 'none'
                                }}
                            >
                                <div className="accordion-scroll-inner">
                                    {manufacturers.map((mfr) => (
                                        <div key={mfr.id}>
                                            <label htmlFor={mfr.slug} className="checkbox-label">
                                                <span>
                                                    <input
                                                        className="form-control radio-css"
                                                        id={mfr.slug}
                                                        name="make"
                                                        type="radio"
                                                        value={mfr.id.toString()}
                                                        checked={filters.manufacturer === mfr.id.toString()}
                                                        onChange={(e) => handleFilterChange('manufacturer', e.target.value)}
                                                    />
                                                    <span className="checkmark checkmark-tick"></span>
                                                    <span>{mfr.name}</span>
                                                </span>
                                            </label>

                                            {/* Show models when manufacturer is selected */}
                                            {filters.manufacturer === mfr.id.toString() && mfr.models && mfr.models.length > 0 && (
                                                <div
                                                    className="model-wrapper show">
                                                    {mfr.models.map((model) => (
                                                        <label key={model.id} htmlFor={model.slug} className="checkbox-label">
                                                            <span>
                                                                <input
                                                                    className="form-control radio-css"
                                                                    id={model.slug}
                                                                    name="model"
                                                                    type="radio"
                                                                    value={model.id.toString()}
                                                                    checked={filters.model === model.id.toString()}
                                                                    onChange={(e) => handleFilterChange('model', e.target.value)}
                                                                />
                                                                <span className="checkmark checkmark-tick"></span>
                                                                <span>{model.name}</span>
                                                            </span>
                                                        </label>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Body Type Filter */}
                        <div
                            className={`form-group mobile-accordion mobile-accordion--desktop no-close no-scroll ${openAccordions.has('bodyType') ? 'active' : ''
                                }`}
                        >
                            <label
                                htmlFor="body_type"
                                className="mobile-accordion-header"
                                onClick={() => toggleAccordion('bodyType')}
                            >
                                <span className="label-text">Bodytype</span>
                                <span className="caret"></span>
                            </label>
                            <div
                                className="mobile-accordion-wrapper accordion-scroll"
                                style={{
                                    display: openAccordions.has('bodyType') ? 'block' : 'none'
                                }}
                            >
                                <div className="accordion-scroll-inner">
                                    <div className="van_size-wrapper" id="van_size-wrapper">
                                        {BODY_TYPES.map((type) => (
                                            <label key={type} htmlFor={type} className="checkbox-label">
                                                <span>
                                                    <input
                                                        className="form-control radio-css"
                                                        id={type}
                                                        name="van_size"
                                                        type="radio"
                                                        value={type}
                                                        checked={filters.bodyType === type}
                                                        onChange={(e) => handleFilterChange('bodyType', e.target.value)}
                                                    />
                                                    <span className="checkmark checkmark-tick"></span>
                                                    <span>{type}</span>
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Transmission Filter */}
                        <div
                            className={`form-group mobile-accordion mobile-accordion--desktop no-close no-scroll ${openAccordions.has('transmission') ? 'active' : ''
                                }`}
                            data-field="transmission"
                            data-type="radio"
                        >
                            <label
                                htmlFor="transmission"
                                className="mobile-accordion-header"
                                onClick={() => toggleAccordion('transmission')}
                            >
                                <span className="label-text">Transmission</span>
                                <span className="caret"></span>
                            </label>
                            <div
                                className="mobile-accordion-wrapper"
                                id="transmission-wrapper"
                                style={{
                                    display: openAccordions.has('transmission') ? 'block' : 'none'
                                }}
                            >
                                <label htmlFor="Automatic" className="checkbox-label">
                                    <span>
                                        <input
                                            type="radio"
                                            id="Automatic"
                                            name="transmission"
                                            value="A"
                                            className="form-control radio-css"
                                            checked={filters.transmission === 'A'}
                                            onChange={(e) => handleFilterChange('transmission', e.target.value)}
                                        />
                                        <span className="checkmark checkmark-tick"></span>
                                        <span>Automatic</span>
                                    </span>
                                </label>
                                <label htmlFor="Manual" className="checkbox-label">
                                    <span>
                                        <input
                                            type="radio"
                                            id="Manual"
                                            name="transmission"
                                            value="M"
                                            className="form-control radio-css"
                                            checked={filters.transmission === 'M'}
                                            onChange={(e) => handleFilterChange('transmission', e.target.value)}
                                        />
                                        <span className="checkmark checkmark-tick"></span>
                                        <span>Manual</span>
                                    </span>
                                </label>
                            </div>
                        </div>

                        {/* Budget Filter */}
                        <div
                            className={`form-group mobile-accordion mobile-accordion--desktop no-close no-scroll ${openAccordions.has('budget') ? 'active' : ''
                                }`}
                            data-field="budget"
                        >
                            <label
                                htmlFor="budget"
                                className="mobile-accordion-header"
                                onClick={() => toggleAccordion('budget')}
                            >
                                <span className="label-text">Budget</span>
                                <span className="caret"></span>
                            </label>
                            <div
                                className="input-container mobile-accordion-wrapper"
                                style={{
                                    display: openAccordions.has('budget') ? 'block' : 'none'
                                }}
                            >
                                {BUDGET_RANGES.map((range) => (
                                    <label key={range.value} htmlFor={range.value || 'any-budget'} className="checkbox-label">
                                        <span>
                                            <input
                                                className="form-control"
                                                id={range.value || 'any-budget'}
                                                name="budget"
                                                type="radio"
                                                value={range.value}
                                                checked={filters.budget === range.value}
                                                onChange={(e) => handleFilterChange('budget', e.target.value)}
                                            />
                                            <span className="checkmark checkmark-tick"></span>
                                            <span>{range.label}</span>
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Fuel Type Filter */}
                        <div
                            className={`form-group mobile-accordion mobile-accordion--desktop no-close no-scroll ${openAccordions.has('fuelType') ? 'active' : ''
                                }`}
                            data-field="fuel_type"
                            data-type="radio"
                        >
                            <label
                                htmlFor="fuel_type"
                                className="mobile-accordion-header"
                                onClick={() => toggleAccordion('fuelType')}
                            >
                                <span className="label-text">Fuel Type</span>
                                <span className="caret"></span>
                            </label>
                            <div
                                className="mobile-accordion-wrapper"
                                id="fuel_type-wrapper"
                                style={{
                                    display: openAccordions.has('fuelType') ? 'block' : 'none'
                                }}
                            >
                                {FUEL_TYPES.map((fuel) => (
                                    <label key={fuel.value || 'any'} htmlFor={fuel.value || 'Any'} className="checkbox-label">
                                        <span>
                                            <input
                                                type="radio"
                                                id={fuel.value || 'Any'}
                                                name="fuel_type"
                                                value={fuel.value}
                                                className="form-control radio-css"
                                                checked={filters.fuelType === fuel.value}
                                                onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                                            />
                                            <span className="checkmark checkmark-tick"></span>
                                            <span>{fuel.label}</span>
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="search-buttons">
                        <button type="submit" className="button button-block button-square button-hover update-search">
                            <span>Search</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
