import { Guide } from './guidesData';
import { GuideHeader } from './GuideHeader';
import { BespokeBuildsPage } from './pages/bespoke-builds/BespokeBuildsPage';
import { BuyingGuidePage } from './pages/buying-guide/BuyingGuidePage';
import { ServiceMaintenancePage } from './pages/service-maintenance/ServiceMaintenancePage';
import { CleanAirZonesPage } from './pages/clean-air-zones-explained/CleanAirZonesPage';
import { VanAccessoriesPage } from './pages/van-accessories/VanAccessoriesPage';
import { FairWearTearPage } from './pages/fair-wear-tear-guide/FairWearTearPage';
import { EndContractPage } from './pages/end-of-contract/EndContractPage';
import { FullMaintenancePage } from './pages/the-complete-guide-to-van-leasing-with-maintenance/FullMaintenancePage';

export const GuideContent = ({ guide }: { guide: Guide }) => {
    switch (guide.slug) {
        case 'bespoke-builds':
            return <BespokeBuildsPage guide={guide} />;
        case 'buying-guide':
            return <BuyingGuidePage guide={guide} />;
        case 'service-maintenance':
            return <ServiceMaintenancePage guide={guide} />;
        case 'clean-air-zones-explained':
            return <CleanAirZonesPage guide={guide} />;
        case 'van-accessories':
            return <VanAccessoriesPage guide={guide} />;
        case 'fair-wear-tear-guide':
            return <FairWearTearPage guide={guide} />;
        case 'end-of-contract':
            return <EndContractPage guide={guide} />;
        case 'the-complete-guide-to-van-leasing-with-maintenance':
            return <FullMaintenancePage guide={guide} />;
        default:
            return (
                <div id="page">
                    <div className="body">
                        <GuideHeader guide={guide} />
                        <div className="flexible-content about-page" id="main">
                            <div className="ctr-double">
                                <div className="flexible-content-inner">
                                    <p style={{ textAlign: 'center' }}>Content for this guide is being updated.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
    }
};
