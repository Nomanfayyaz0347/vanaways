'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const VideoSection = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div className="about-page about-page--bg-half ctr-double">
            <div className="about-section about-section--video video-section" data-id="1">
                {!isPlaying ? (
                    <div
                        className="about-section--video-img video-section--image"
                        id="video-img-1"
                        onClick={() => setIsPlaying(true)}
                        style={{ cursor: 'pointer' }}
                    >
                        <picture>
                            <Image
                                src={getCloudinaryUrl("/uploads/Group 7569-image().png")}
                                alt="Part Exchange"
                                width={1275}
                                height={673}
                                id="video-trigger-1"
                                style={{ width: '100%', height: 'auto' }}
                            />
                        </picture>
                        <svg id="icon" data-name="Group 7570" xmlns="http://www.w3.org/2000/svg" width="141.953" height="141.953" viewBox="0 0 141.953 141.953">
                            <circle id="Ellipse_4445" data-name="Ellipse 4445" cx="70.976" cy="70.976" r="70.976" fill="#e92a3e"></circle>
                            <path id="Polygon_17" data-name="Polygon 17" d="M20.435,1.429a1,1,0,0,1,1.715,0L41.677,33.974a1,1,0,0,1-.857,1.514H1.766a1,1,0,0,1-.857-1.514Z" transform="translate(92.269 49.683) rotate(90)" fill="#fff"></path>
                        </svg>
                    </div>
                ) : (
                    <div className="video-section--video video-wrapper" id="video-vid-1" style={{ display: 'block' }}>
                        <iframe
                            width="560"
                            height="315"
                            src="https://www.youtube.com/embed/s92NdB2c6ko?autoplay=1"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                )}
            </div>
        </div>
    );
};
