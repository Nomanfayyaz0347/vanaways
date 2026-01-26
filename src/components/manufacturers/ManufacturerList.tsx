import Link from 'next/link'
import { Manufacturer } from '@/data/manufacturersData'

interface ManufacturerListProps {
    manufacturers: Manufacturer[]
}

export function ManufacturerList({ manufacturers }: ManufacturerListProps) {
    return (
        <div className="manufacturer-list">
            <div className="ctr-double">
                <h1>Manufacturers</h1>
                <div className="make-logos">
                    {manufacturers.map((manufacturer) => (
                        <div key={manufacturer.slug} className="make-link">
                            <div>
                                <Link href={`/vans/${manufacturer.slug}`}>
                                    <div>
                                        <img
                                            src={manufacturer.logo}
                                            alt={manufacturer.name}
                                            loading="lazy"
                                        />
                                    </div>
                                    <span className="manufacturer-name">{manufacturer.name}</span>
                                    <span className="manufacturer-range-count">
                                        {manufacturer.modelCount} {manufacturer.modelCount === 1 ? 'Model' : 'Models'}
                                    </span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
