import type { Metadata } from 'next'
import { initialDisclosureData } from './data'
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
export const metadata: Metadata = {
    title: 'Initial Disclosure Document | Vanaways',
    description: 'Vanaways Initial Disclosure Document',
}

export default function InitialDisclosurePage() {
    return (
        <main className=" page-content">
            <Breadcrumbs />
            <div className="ctr-double default">
                <h1><strong data-olk-copy-source="MessageBody">Initial Disclosure Document</strong></h1>
                <div className="content">
                    {initialDisclosureData.map((section, index) => (
                        <div className='legal_box' key={index}>

                            {section.title && (
                                <>
                                    <div className='legal_hea'><strong>-{section.title}</strong></div>

                                </>
                            )}
                            {section.content.map((paragraph, pIndex) => (
                                <div className='legal_pra' key={pIndex} dangerouslySetInnerHTML={{ __html: paragraph }} />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}
