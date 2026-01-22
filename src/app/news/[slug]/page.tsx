import React from 'react';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/components/news/newsData';
import { NewsArticleHeader } from '@/components/news/details/NewsArticleHeader';
import { NewsArticleHero } from '@/components/news/details/NewsArticleHero';
import { NewsArticleBody } from '@/components/news/details/NewsArticleBody';
import { RelatedArticles } from '@/components/news/details/RelatedArticles';
import { NewsTags } from '@/components/news/details/NewsTags';
import { ReviewsSlider } from '@/components/home/reviews/ReviewsSlider';
import { Newsletter } from '@/components/footer/Newsletter';
import { ContactAboutSection } from '@/components/home/ContactAboutSection';
import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata(
    props: Props
): Promise<Metadata> {
    const params = await props.params;
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) {
        return {
            title: 'News Not Found',
        };
    }
    return {
        title: post.title,
    };
}

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function NewsDetailsPage(props: Props) {
    const params = await props.params;
    const post = blogPosts.find((p) => p.slug === params.slug);

    if (!post) {
        notFound();
    }

    const relatedPosts = blogPosts
        .filter(p => p.id !== post.id)
        .slice(0, 3);

    const shareUrl = `https://vanaways.co.uk/news/${post.slug}`;

    return (
        <main>
            <Breadcrumbs />
            <NewsArticleHeader
                title={post.title}
                author={post.author}
                date={post.date}
                authorIcon={post.authorIcon}
            />
            <NewsArticleHero
                image={post.image}
                srcset={post.srcset}
                title={post.title}
            />
            <NewsArticleBody
                content={post.content}
                shareUrl={shareUrl}
                title={post.title}
            />
            <NewsTags tags={post.tags} />
            <RelatedArticles articles={relatedPosts} />
            <ContactAboutSection />
            <ReviewsSlider />

        </main>
    );
}
