import React from 'react';

export const ChargingElectricVansContent = () => {
    return (
        <div className="flexible-content about-page" id="main">
            <div className="ctr-double">
                <div className="flexible-content-inner">
                    <section className="block-single-text align-left spacing-medium" style={{ order: 99 }}>
                        <div className="text">
                            <h2>Charging At Home Or Work</h2>
                            <p>&ZeroWidthSpace;Do you keep your van at home or at your workplace overnight? Either way, this is the ideal time to recharge in preparation for the next day. Many employers across the country are starting to offer charging access.</p>
                            <p>Grants are available for home chargers. And, some vehicles even come with free charger installation. If you have home or off-street parking, you can install a wall box charger. This is the most practical option to recharge your electric van.</p>
                            <p>However, electric vans can be plugged in with a regular socket. Also, many electricity providers are happy to discuss low-rate overnight tariffs. This will reduce your motoring costs.</p>
                            <h2>Charging While On The Road</h2>
                            <p>Will you be driving your electric van around all day? If so, there may be times when you need to top it up at a public charging point. More public charging points are being installed across the UK all the time. Currently, there are over 12,000 public charging points in the UK. This ensures you can charge your van at petrol stations, supermarkets, leisure centres and car parks.</p>
                            <p>Today, most electric vans come with a built-in sat-nav. These have a database of available charging stations nearby. Alternatively, there are plenty of apps you can download yourself. These apps can help you find stations nearby, such as Zap Map or Open Charge Map.</p>
                            <h2>Search The Open Charge Map Below</h2>
                            <p style={{ position: 'relative', paddingBottom: '30.25%', height: 0, overflow: 'hidden' }}>
                                <iframe
                                    src="https://map.openchargemap.io/?mode=embedded"
                                    width="100%"
                                    height="500px"
                                    allowFullScreen
                                    style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '500px' }}
                                    title="Open Charge Map"
                                ></iframe>
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};
