import { VanCard } from '@/components/vans/VanCard'

interface Van {
    id: number
    name: string
    slug: string
    monthlyPrice: number
    images: string[]
    manufacturer: {
        name: string
        slug: string
    }
    badges?: string[]
    fuelType?: string
    transmission?: string
}

interface VanGridProps {
    vans: Van[]
}

export function VanGrid({ vans }: VanGridProps) {
    if (!vans || vans.length === 0) {
        return (
            <div className="no-results">
                <h3>No vans found</h3>
                <p>Try adjusting your filters to see more results.</p>
            </div>
        )
    }

    return (
        <div className="deal-list deal-boxes">
            {vans.map((van) => (
                <VanCard key={van.id} van={van} />
            ))}
        </div>
    )
}
