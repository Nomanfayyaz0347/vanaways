import { Metadata } from 'next'
import { ManufacturerList } from '@/components/manufacturers/ManufacturerList'
import { manufacturers } from '@/data/manufacturersData'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'
import { ContactAboutSection } from '@/components/home/ContactAboutSection'
import { ReviewsSlider } from '@/components/home/reviews/ReviewsSlider'

export const metadata: Metadata = {
    title: 'Van Manufacturers | Vanaways',
    description: 'Browse all van manufacturers and explore their range of commercial vehicles available at Vanaways.',
}

export default function ManufacturersPage() {
    return (
        <div id="page">
            <div className="body">
                <Breadcrumbs />
                <ManufacturerList manufacturers={manufacturers} />
                <ContactAboutSection />
                <ReviewsSlider />
            </div>
        </div>
    )
}
