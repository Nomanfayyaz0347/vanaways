'use client'

import React, { useEffect, useRef, useState } from 'react';
import { VanData } from '@/lib/data/vansData';
import 'glightbox/dist/css/glightbox.min.css';

interface VanGalleryProps {
    van: VanData;
}


export const VanGallery: React.FC<VanGalleryProps> = ({ van }) => {
    // Main image from data
    const mainImage = van.image

    // Repeat for testing (Total 8 images: 1 main + 4 visible subs + 3 hidden)
    const galleryImages = Array(8).fill(mainImage)

    const lightboxRef = useRef<any>(null)

    useEffect(() => {
        // Init GLightbox
        import('glightbox').then(({ default: GLightbox }) => {
            lightboxRef.current = GLightbox({
                selector: '.glightbox',
                touchNavigation: true,
                loop: true,
                autoplayVideos: true
            });
        })

        return () => {
            if (lightboxRef.current) {
                lightboxRef.current.destroy()
            }
        }
    }, [])

    return (
        <div className="range-gallery ctr">
            <style dangerouslySetInnerHTML={{
                __html: `
                .van-gallery-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 10px;
                }
                .sub-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 10px;
                    height: 100%;
                }
                .sub-grid img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 4px;
                }
                 .main-img-container {
                    position: relative;
                 }
                .main-img-container img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 4px;
                    min-height: 300px;
                }
                 .gallery-item {
                    position: relative;
                    display: block;
                    overflow: hidden;
                    cursor: pointer;
                 }
                 .view-gallery-overlay {
                    position: absolute;
                    bottom: 10px;
                    right: 10px;
                    background: rgba(0,0,0,0.7);
                    color: white;
                    padding: 5px 10px;
                    border-radius: 4px;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    font-size: 14px;
                    pointer-events: none;
                 }
                 /* Video button positioning */
                 .video-btn-overlay {
                    position: absolute; 
                    bottom: 20px; 
                    left: 20px; 
                    z-index: 10;
                 }

                @media (min-width: 992px) {
                    .van-gallery-grid {
                        grid-template-columns: 2fr 1fr;
                         height: 500px; 
                    }
                     .main-img-container {
                        height: 100%;
                     }
                }
            `}} />

            <div className="van-gallery-grid">
                {/* Main Image (Left) */}
                <div className="main-img-container gallery-item">
                    <a href={galleryImages[0]} className="glightbox" data-gallery="gallery1">
                        <img
                            src={galleryImages[0]}
                            alt={`${van.name} Main`}
                            onError={(e) => { e.currentTarget.src = '/themes/vanaways/img/placeholder.png' }}
                        />
                    </a>
                    <div className="video-btn-overlay">
                        <a href="#" target="_blank" className="button button-small button-square" onClick={(e) => e.stopPropagation()}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30">
                                <g id="Group_7570" data-name="Group 7570" transform="translate(-335.544 -3552.544)">
                                    <circle id="Ellipse_4445" data-name="Ellipse 4445" cx="15" cy="15" r="15" transform="translate(335.544 3552.544)" fill="#fff"></circle>
                                    <path id="Polygon_17" data-name="Polygon 17" d="M5.222,1.189a1,1,0,0,1,1.645,0L11,7.172a1,1,0,0,1-.822,1.569H1.907a1,1,0,0,1-.822-1.569Z" transform="translate(355.903 3561.727) rotate(90)" fill="#e92a3e"></path>
                                </g>
                            </svg>
                            <span>Watch our video review</span>
                        </a>
                    </div>
                </div>

                {/* Sub Grid (Right) */}
                <div className="sub-grid">
                    {galleryImages.slice(1, 5).map((img, index) => (
                        <a key={index} href={img} className="glightbox gallery-item" data-gallery="gallery1">
                            <img
                                src={img}
                                alt={`${van.name} Thumbnail ${index + 1}`}
                                onError={(e) => { e.currentTarget.src = '/themes/vanaways/img/placeholder.png' }}
                            />
                            {index === 3 && ( // Show overlay on the last (4th) thumbnail
                                <div className="view-gallery-overlay">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 18.491 18.497">
                                        <g id="Layer_52_New" data-name="Layer 52" transform="translate(-1.246 -1.25)">
                                            <path id="Path_10430_New" data-name="Path 10430" d="M15.66,1.25H5.336A4.086,4.086,0,0,0,1.25,5.336V15.66a.077.077,0,0,0,0,.043,4.086,4.086,0,0,0,4.086,4.043H15.66a4.086,4.086,0,0,0,4.078-4.026h0V5.336A4.086,4.086,0,0,0,15.66,1.25Zm2.8,12.689-3.6-4.112a2.443,2.443,0,0,0-3.562,0L8.829,12.649l-.809-.981a2.374,2.374,0,0,0-3.648,0L2.54,13.879V5.336a2.8,2.8,0,0,1,2.8-2.8H15.66a2.8,2.8,0,0,1,2.8,2.8Z" transform="translate(0)" fill="#fff"></path>
                                            <circle id="Ellipse_4458_New" data-name="Ellipse 4458" cx="1.721" cy="1.721" r="1.721" transform="translate(4.476 4.476)" fill="#fff"></circle>
                                        </g>
                                    </svg>
                                    <span>View Full Gallery</span>
                                </div>
                            )}
                        </a>
                    ))}
                </div>
            </div>

            {/* Hidden links for the rest of the images to be included in the lightbox */}
            <div style={{ display: 'none' }}>
                {galleryImages.slice(5).map((img, index) => (
                    <a key={index + 5} href={img} className="glightbox" data-gallery="gallery1"></a>
                ))}
            </div>

        </div>
    )
}
