import type { Metadata } from 'next'
import { privacyPolicyData } from './data'
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
    title: 'Privacy Policy | Vanaways',
    description: 'Vanaways Privacy Policy',
}

export default function PrivacyPolicyPage() {
    return (
        <main className="page-content">
            <Breadcrumbs />
            <div className="ctr-double default">
                <h1><strong data-olk-copy-source="MessageBody">Privacy Policy</strong></h1>
                <div className="content">
                    {privacyPolicyData.map((section, index) => (
                        <div className='legal_box' key={index}>
                            {section.title && (
                                <>
                                    <div className='legal_hea'><h2><strong>{section.title}</strong></h2></div>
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
