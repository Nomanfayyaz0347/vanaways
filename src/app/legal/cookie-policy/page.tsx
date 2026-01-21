import type { Metadata } from 'next'
import { cookiePolicyData } from './data'
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
    title: 'Cookie Policy | Vanaways',
    description: 'Vanaways Cookie Policy',
}

export default function CookiePolicyPage() {
    return (
        <main className="page-content">
            <Breadcrumbs />
            <div className="ctr-double default">
                <h1><strong data-olk-copy-source="MessageBody">Cookie Policy</strong></h1>
                <div className="content">
                    {cookiePolicyData.map((section, index) => (
                        <div className='legal_box' key={index}>
                            {section.title && (
                                <>
                                    <div className='legal_hea'><h3><strong>{section.title}</strong></h3></div>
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
