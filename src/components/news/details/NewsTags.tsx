"use client";
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface NewsTagsProps {
    tags?: string[];
}

export const NewsTags: React.FC<NewsTagsProps> = ({ tags }) => {
    const router = useRouter();

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        router.push(e.target.value);
    };

    return (
        <div className="blog-page-section-tags">
            <div className="ctr-double">
                <ul className="layout blog-filters toggle-tags">
                    <li className="">
                        <Link href="/news">More News</Link>
                    </li>
                    {tags?.map(tag => (
                        <li key={tag} className="">
                            <Link href={`/news?tag=${encodeURIComponent(tag)}`}>{tag}</Link>
                        </li>
                    ))}
                </ul>

                <div className="form-group tags-dropdown">
                    <label htmlFor="tags-dropdown" className="visuallyhidden">Filter by</label>
                    <select
                        className="form-control select-css blog-tags-dropdown"
                        id="tags-dropdown"
                        onChange={handleSelectChange}
                        defaultValue="/news"
                    >
                        <option value="/news">Showing: All</option>
                        <option value="/news/?tag=van+advice">Showing: van advice</option>
                        <option value="/news/?tag=press+release">Showing: press release</option>
                        <option value="/news/?tag=van+review">Showing: van review</option>
                    </select>
                </div>
            </div>
        </div>
    );
};
