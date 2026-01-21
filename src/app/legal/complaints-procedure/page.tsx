import type { Metadata } from 'next'
import { complaintsProcedureData } from './data'
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
    title: 'Complaints Procedure | Vanaways',
    description: 'Vanaways Complaints Procedure',
}

export default function ComplaintsProcedurePage() {
    return (
        <main className="page-content">
            <Breadcrumbs />
            <div className="ctr-double default">
                <h1><strong data-olk-copy-source="MessageBody">Complaints Procedure</strong></h1>
                <div className="content">
                    {complaintsProcedureData.map((section, index) => (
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
