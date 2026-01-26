import { getCloudinaryUrl } from '@/lib/cloudinary';
import { Guide } from './guidesData';

export const GuideHeader = ({ guide }: { guide: Guide }) => {
    const title = guide.headerTitle || guide.title;

    return (
        <section className="guides-header full-header-ctr full-header-guide full-header-ctr--flexible full-header-ctr--short">
            <div
                className="full-header-background"
                id="full-header-background"
                style={{ backgroundImage: `url('${getCloudinaryUrl(guide.headerImage || guide.image)}')` }}
            ></div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1 className="centered">{title}</h1>
                    {/* Some guides might have a subtitle, but simple for now */}
                </div>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
