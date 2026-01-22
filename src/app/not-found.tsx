'use client'

import Link from 'next/link'
import { getCloudinaryUrl } from '@/lib/cloudinary'

export default function NotFound() {
    return (
        <div className="not-found-page">
            <div className="ctr-double centered" style={{ padding: '100px 20px', textAlign: 'center' }}>
                <div style={{ marginBottom: '40px' }}>
                    <img
                        src={getCloudinaryUrl("/themes/vanaways/img/logos/logo.png")}
                        alt="Vanaways Logo"
                        style={{ maxWidth: '250px', margin: '0 auto' }}
                    />
                </div>
                <h1 style={{ fontSize: '12rem', fontWeight: '900', color: '#114598', margin: '0', lineHeight: '1' }}>404</h1>
                <h2 style={{ fontSize: '3rem', marginBottom: '20px' }}>Page Not Found</h2>
                <p style={{ fontSize: '1.8rem', color: '#666', maxWidth: '600px', margin: '0 auto 40px' }}>
                    Sorry, the page you are looking for doesn't exist or has been moved.
                    Don't worry, you can find plenty of other great van deals on our homepage.
                </p>
                <Link href="/" className="button button-large">
                    Back to Homepage
                </Link>
            </div>

            <style jsx global>{`
        .not-found-page {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #fff;
        }
      `}</style>
        </div>
    )
}
