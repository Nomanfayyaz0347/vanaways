import { StaticImageData } from 'next/image'

export interface SingleTextBlock {
    type: 'single-text';
    content: string; // HTML content
    alignment?: 'left' | 'center' | 'right';
    spacing?: 'short' | 'medium' | 'tall';
}

export interface AccentTextBlock {
    type: 'accent-text';
    content: string; // HTML content
    theme?: 'red' | 'dark-blue' | 'light-blue';
    layout?: 'one-column' | 'two-column' | 'three-column';
    spacing?: 'short' | 'medium' | 'tall';
}

export interface ColumnsPuffBlock {
    type: 'columns-puff';
    variant: 'image-right' | 'image-left' | 'image-grid' | 'image-carousel';
    gridColumns?: 1 | 2 | 3 | 4; // For image-grid variant
    items: {
        image: string;
        title?: string;
        content?: string; // HTML content
        imageWidth?: number;
        imageHeight?: number;
    }[];
    spacing?: 'short' | 'medium' | 'tall';
}

export interface ContactSectionBlock {
    type: 'contact-section';
}

export type GuideBlock = SingleTextBlock | AccentTextBlock | ColumnsPuffBlock | ContactSectionBlock;

export interface Guide {
    slug: string;
    title: string;
    excerpt: string;
    image: string;
    headerImage?: string; // Specific header image if different from listing image
    headerTitle?: string; // Specific header title if different from listing title
    content: GuideBlock[];
}

export const guides: Guide[] = [
    {
        slug: 'buying-guide',
        title: 'Buying Guide',
        excerpt: 'We know that buying a van can be a minefield. With so many makes, models, and deals to choose from, it can be difficult to know where to start.',
        image: '/uploads/guide-1.jpg',
        headerImage: '/uploads/BespokeBuildsBanner.jpg',
        content: [
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2><strong>Finding the right van for you</strong></h2>
                    <p>Depending on your trade, you may require a specific type of van to get the job done. If your day-to-day involves carrying heavy goods and materials, then payload will be a key factor in your decision making. Whereas, if you transport larger but lighter loads, then the load space dimensions (length and roof height) will be your primary concern.</p>
                    <p>There are a huge variety of van types to choose from which have been designed to suit a range specific needs, but deciphering the jargon can be confusing if you don&rsquo;t know your GVW (Gross Vehicle Weight) from your LWB (Long Wheelbase).</p>
                    <p>See our <a href="/guides/van-accessories">Van Accessories guide</a>&nbsp;to help you decide what you should add to your vehicle to help you get the job done.</p>
                `
            },
            {
                type: 'columns-puff',
                variant: 'image-left',
                spacing: 'tall',
                items: [
                    {
                        image: '/uploads/Buying-Guide-Collages-High-Quality-image(960x732-crop).jpg',
                        title: 'Small Vans',
                        content: `
                            <p>Small vans are perfect for navigating city streets and fitting into tight parking spaces. They offer a surprising amount of load space for their size and are ideal for tradespeople who don't need to carry huge loads.</p>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'tall',
                items: [
                    {
                        image: '/uploads/Buying-Guide-Collages-High-Quality-1-image(960x732-crop).jpg',
                        title: 'Medium Vans',
                        content: `
                            <p>Medium vans offer a great balance between load space and manoeuvrability. They are the most popular choice for many businesses, providing enough room for 3 euro pallets and a good payload capacity.</p>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'columns-puff',
                variant: 'image-left',
                spacing: 'tall',
                items: [
                    {
                        image: '/uploads/Buying-Guide-Collages-High-Quality-2-image(960x732-crop).jpg',
                        title: 'Large Vans',
                        content: `
                            <p>When you need maximum load space and payload, a large van is the answer. Available in various lengths and heights, these vans can handle almost anything you throw at them. Perfect for house moves, large deliveries, and heavy-duty work.</p>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'tall',
                items: [
                    {
                        image: '/uploads/Buying-Guide-Collages-High-Quality-3-image(960x732-crop).jpg',
                        title: 'Pickups',
                        content: `
                            <p>Pickups are robust, versatile, and stylish. With 4-wheel drive capabilities, they are perfect for off-road use and towing. They also double up as great family vehicles with their double cab options.</p>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'contact-section'
            }
        ]
    },
    {
        slug: 'van-accessories',
        title: 'Van Accessories',
        excerpt: 'New van accessories serve multiple purposes and functions aside from just looking ‘aesthetically pleasing’.',
        image: '/uploads/guide-2.jpg',
        headerImage: '/uploads/Vehicle-Accessories-Banner-High-Quality2-image.jpg',
        content: [
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h1 style="text-align: left;">Van Accessories Through Vanaways</h1>
                    <p>&nbsp;</p>
                    <p>New van accessories serve multiple purposes and functions aside from just looking &lsquo;aesthetically pleasing&rsquo;. Having additional accessories fitted to your brand-new van can help to enhance its practicality, security, and functionality.</p>
                    <p>Aftermarket accessories are a great way to tailor your vehicle to suit your individual needs, however if you require a van to fit a specific purpose then you should consider a van conversion for total flexibility and ease to better suit your business operations.</p>
                    <p>Due to our widespread network across the UK we can source and supply any van accessories prior or post delivery of the vehicle, leaving you with your desired furnished van hassle-free.</p>
                    <p>Read the below guide on all things related to van accessories, check out our latest van deals and get in touch to see how we can get you into the van of your dreams!</p>
                `
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Vehicle-Accessories-Collages-High-Quality-1-image().jpg',
                        title: 'Signwriting and Livery',
                        content: `
                            <p><br />Your commercial vehicle serves not only as a practical tool for your enterprise but also as its public face. It&rsquo;s the means through which customers identify you and distinguish your services while on the move, making it a crucial advertising asset. You aim for your van to not just facilitate tasks but also to embody your business ethos. Signwriting serves as a powerful tool for brand visibility creating the ability to reach a wide audience while on the move; effectively turning every journey into a marketing opportunity.<br /><br />Here at Vanaways we are able to offer signwriting to our customers prior or post delivery of your new vehicle. The most common forms of livery you can have on your vans are:</p>
                            <ul>
                            <li>Full Vehicle Wraps.</li>
                            <li>Partial Vehicle Wraps.</li>
                            <li>Vinyl Lettering and Decals.</li>
                            <li>Magnetic Signs.</li>
                            <li>Reflective Livery.</li>
                            <li>Chapter 8 Markings.</li>
                            </ul>
                            <p>By selecting the appropriate type of livery based on your branding needs, budget, and operational requirements, businesses can effectively leverage their commercial vans as mobile advertising platforms.<br /><br /><strong>Prices start from just &pound;346.92 for a FULL vehicle wrap!</strong></p>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2><strong>Interior Liners</strong></h2>
                    <p>Interior liners are great van accessories as they protect the interior of your new van, avoiding the subsequent damaged accrued via the loading/unloading and transport of goods and materials; whilst increasing cargo stability all together. Most commonly it is divided into 3 sections &ndash; wall, ceiling, and door liner; all provide added protection to the interior of the vehicle, but additionally creates a thermal barrier to mitigate extreme weather conditions and safeguards windows to avoid potential damage during transit.</p>
                `
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Locks-Collage-High-Quality-image(960x732-crop).jpg',
                        content: `
                            <h3><strong>Ply lining</strong></h3>
                            <p>Ply lining is a type of interior lining using a plywood material, that comes in a variety of thickness starting at 5.5mm &ndash; 12mm. Due to its shape and structure installation can be more difficult, however one of its great benefits is that it acts as a great moisture barrier. &nbsp;It is an essential lining for most businesses, as it is the most cost-effective form of van liner on the market.</p>
                            <h3><strong>Rubber Lining</strong></h3>
                            <p>Rubber lining is a popular form of van lining amongst tradespeople as it offers anti-slip properties, combined with enhanced durability. One of its advantages is that it&rsquo;s waterproof and an easy-to-clean surface, however once wet it can become slippery which may oppose problems upon loading/unloading goods and materials. The cost of rubber van lining is subject to quality of the material, desired texture, and installation complexity; with this in mind, it can be a more costly option in comparison to other available liners.</p>
                            <h3><strong>Carpet Lining</strong></h3>
                            <p>Carpet lining is another form of liner that provides excellent insulation, comfort, noise reduction and additional padding for the transport of fragile goods. Favourably, carpet liner acts as a great shock absorber, however it can be difficult and tedious to clean. Similar to rubber lining, carpeted liner is typically more expensive, and the cost depends on the style/thickness of the carpet, the area of the space, and installation difficulty.</p>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h3><strong>Spray-In Liner</strong></h3>
                    <p>Spray on lining is most commonly seen in pick up vehicles, which generally comes as a standard option upon purchase. The Polyurethane based protective coating makes it non-slip and easy to clean, providing an extra layer of protection to load beds; reducing the risk of corrosion from water and metal components. This PE liner comes in a variety of colour choices giving the owner total control over personalisation.</p>
                    <h3><strong>Poly Lining&nbsp;</strong></h3>
                    <p>Poly van lining is a versatile liner due to its durability, increased strength and damp proofing properties making it a popular choice for liner installations across multiple industries. Poly lining is made of Polypropylene, which is a low density, robust thermoplastic which possesses light-weight properties to maximise the payload of your vehicle. Furthermore, Polylining excels when it comes to hygiene as it doesn&rsquo;t absorb or retain bacteria, making it ideal for pharmaceutical transportation, emergency services and health care logistics.</p>
                `
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2>Roof Racks</h2>
                    <p>Roof racks are versatile van accessories that serve several benefits such as increased internal cargo space, enhanced functionality, additional storage options, and supplementary loading options. There are multiple roof rack options that have been designed with the end user in mind to enhance practicality:</p>
                `
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Locks-Collage-High-Quality-1-image(960x732-crop).jpg',
                        content: `
                            <p><strong>Roof Bars</strong>&nbsp;&ndash; This is the &lsquo;standard&rsquo; option for roof racks, individual bars (usually a set of two) that run across the top of your vehicle.</p>
                            <p><strong>Modular Roof Racks</strong>&nbsp;&ndash; These roof racks feature more than two roof bars and are fashioned in a modular design to create a singular full-rack on your roof.</p>
                            <p><strong>Roof Rack Rollers</strong>&nbsp;&ndash; Roof rack rollers are singular bars that have a &lsquo;rolling&rsquo; mechanism which allows for the easy loading of long items such as ladders and planks from the rear of the vehicle. Most commonly, they are fitted as an addition to a roof rack rather than a standalone accessory.</p>
                            <p><strong>Roof Rack Ladders</strong>&nbsp;&ndash; An additional accessory for roof racks/bars whereby a ladder is mounted to the rear of the vehicle to give you better access to the cargo secured on the roof racks, making it easier to load and unload goods.</p>
                            <p><strong>Roof Rack Walkways/Crawler Boards</strong>&nbsp;&ndash; These types of roof accessories are attached to a full rack system, providing a stable platform for safe and easy roof access.</p>
                            <p><strong>Pipe Tube/Carriers</strong>&nbsp;&ndash; Similar to your roof rack ladders, pipe carriers are an additional accessory that can be added to a roof rack which provides dedicated space to transporting pole, pipes, and plastic conduit.</p>
                            <p><strong>Window Frails</strong>&nbsp;&ndash; Made from lightweight aluminium, these frails can be fitted to the side of your van to assist in the transportation of glass units and shop fronts. They can be fitted to a half or full-sized roof rack and are secured via a rubberised and spring pole system.</p>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Locks-Collage-image(960x732-crop).png',
                        title: 'Locks',
                        content: `
                            <p>Investing in additional locks as part of your new van &lsquo;accessories&rsquo; enhances security to safeguard valuable cargo, deter potential theft, and to fortify entry points; acting as a formidable barrier against unauthorized access. We&rsquo;ve listed below the most common and effective types of locks on the market to help you navigate the process of increasing van security!</p>
                            <p><strong>Slam Locks</strong><br />Slam locks are an important accessory to enhance the security of your van, acting as a deterrent to opportunistic thieves making it less vulnerable to theft. The automatic lock system takes effect when the doors are closed, eliminating the hassle of individually locking each door. In turn, slam locks offer the opportunity for the quick loading and unloading of goods and materials, whilst providing the driver peace of mind that the vehicle is secure.</p>
                            <p><strong>Dead Locks</strong><br />A deadlock serves as a robust mechanical security measure, operating via a key mechanism whereby a bolt is extended through the van&rsquo;s bodywork to securely lock the vehicle. Deadlocks are tailored more towards cab doors which is the primary point of entry, opposed to the load area doors. Furthermore, It offers enhanced security and protection for van owners that are looking to further secure their vehicle.</p>
                            <p><strong>Hook Locks</strong></p>
                            <p>Hook locks are designed specifically to secure the side and rear doors of a van, which requires manual operation from the driver to unlock. This feature makes hook locks particularly suitable for individuals looking to secure the load space of their van when it&rsquo;s parked. It encompasses a robust design meaning that even under extreme force, any attempts made to gain unauthorized entry to the van are highly improbable.</p>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Vehicle-Accessories-Collages-High-Quality-image(960x732-crop).jpg',
                        title: 'Towbars',
                        content: `
                           <p>Towbars are incredibly useful van accessories to have fitted to your van and are by far the most popular choice of accessory for multiple businesses. A towbar fosters the ability to create towing opportunities, equalling the total weight of your vehicle. This is especially important for businesses or individuals who need to transport heavy loads and additional cargo, providing a cost-effective solution.</p>
                            <p>Assessing which towbar is most suitable for your &lsquo;towing needs&rsquo; can be difficult to navigate with so many variations on the market. Deciphering the right type of towbar for you will depend on the van you&rsquo;re driving and what you&rsquo;ll be towing.</p>
                            <p><strong>Ball vs Ball and Pin</strong></p>
                            <p>These are the main types of towbars that you will come across on the roads, both are fitted with a separate tow bar bracket subject to your van type. Ball towbars can support most of your recreational towing needs and are compatible with a large variety of vehicles.</p>
                            <p>Swan neck towbars are another type of &lsquo;ball towbar&rsquo; which are less likely to trigger parking sensors due to their design, however they can be more expensive, and the tow ball height cannot be modified.</p>
                            <p>Ball and Pin hitches are designed more towards agricultural and industrial towing due to their structure and wider functional capabilities. They are compromised of both a tow ball and a pin which allows for the attachment and towing of plant sized trailers and tow ropes.</p>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <p><strong>Electrics</strong></p>
                    <p>How do the electrics work? There are two different types of sockets when it comes to towbars either a 7-pin or 13-pin. The main differences between the two is that the 13-pin plug has more lighting functions which are essential when towing larger trailers, caravans or horseboxes; opposed to the 7-pin plug that only supports basic lighting functions such as indicators and brake lights which is the minimum standard for towing bike carriers/small trailers.</p>
                `
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2>Vehicle Safety Solutions</h2>
                    <p>The FHOSSField Pedestrian Detection Zone combines next-generation exclusion zone technology with advanced AI detection algorithms that pick up human silhouettes, to create a full coverage 24-hour pedestrian safety system.</p>
                    <p><em><strong>&ldquo;Where there is light there is life&rdquo;</strong></em></p>
                    <p>They have combined these technologies to bring this true turn-key solution to market, to provide both on-highway and off-highway vehicles with a single comprehensive pedestrian detection zone system.</p>
                `
            },
            {
                type: 'contact-section'
            }
        ]
    },
    {
        slug: 'bespoke-builds',
        title: 'Bespoke Builds',
        excerpt: 'We can create a van that is as unique as your business! From simple racking to full blown welfare vans, we can do it all.',
        image: '/uploads/guide-3.jpg',
        headerImage: '/uploads/BespokeBuildsBanner.jpg',
        content: [
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2><strong>What is a Van Conversion?</strong></h2>
                    <p>A van conversion is the modification of a commercial vehicle to serve a specific purpose or function aside from the general transport of goods/materials. They are custom-built vehicles that are tailored to the owner's specifications subject to their individual or business needs.</p>
                    <p>Conversions can range from simple shelving and racking to a complete overhaul of the vehicle&rsquo;s interior and exterior. This can include anything from adding extra seating, windows, and insulation to installing specialized equipment like refrigeration units, wheelchair ramps, or mobile workshops. We work with a network of approved partners to help you build the van you need.</p>
                    <p><strong>You can finance your build!&nbsp;</strong></p>
                    <p>One of the great bonuses of having your new van converted is that you can roll the cost of the conversion into your monthly finance entitlement! This is a cost-effective alternative to paying for the work outright and helps to reduce the initial high startup costs for new businesses.</p>
                `
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Luton-1-image(960x732-crop).jpg',
                        title: 'Luton Vans',
                        content: `
                            <p>Luton vans are the superhero of the LCV world, due to their distinct appearance of an extended box body over the cabin area (the Kick) that offers extra storage space. They are a popular choice for delivery drivers and removal companies due to the huge volume they can take which is ideal for transporting large, heavy, and awkward items.</p>
                            <p><strong>Key Features:</strong></p>
                            <ul>
                            <li><strong>Spacious Interior:&nbsp;</strong>The box-style body provides ample headroom and cargo space making it easier to stack and organise goods.</li>
                            <li><strong>Easy Loading:&nbsp;</strong>Many Luton vans come equipped with tail lifts to facilitate the easy loading of heavy items, reducing the manual handling risk.</li>
                            <li><strong>Versatility:&nbsp;</strong>Whether you&rsquo;re moving house or transporting equipment with the additional kick space you can get even more in.</li>
                            </ul>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'columns-puff',
                variant: 'image-left',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Dropside-1-image(960x732-crop).jpg',
                        title: 'Dropside Vans',
                        content: `
                            <p>Dropside vans feature a flatbed rear with sides that can be 'dropped' down for easy access for loading. They are widely used in the construction and landscaping industries for transporting loose materials like sand, gravel, and building supplies.</p>
                            <p><strong>Key Features:</strong></p>
                            <ul>
                            <li><strong>Accessible Loading:&nbsp;</strong>The fold-down sides allow for loading from the side and rear, perfect for forklift operations.</li>
                            <li><strong>Durability:&nbsp;</strong>Built to handle tough environments, dropside vans are rugged and reliable.</li>
                            <li><strong>Payload Capacity:&nbsp;</strong>Designed to carry heavy loads, they offer excellent payload capabilities.</li>
                            </ul>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Tipper-1-image(960x732-crop).jpg',
                        title: 'Tipper Vans',
                        content: `
                            <p>Tipper vans are similar to dropside vans but come with a hydraulic ram mechanism that can lift the front of the load area to tip the load out of the rear. This feature makes them indispensable for dumping loose materials quickly and efficiently.</p>
                            <p><strong>Key Features:</strong></p>
                            <ul>
                            <li><strong>Efficiency:&nbsp;</strong>Saves time and effort by unloading materials in seconds.</li>
                            <li><strong>Robust Construction:&nbsp;</strong>Engineered to withstand heavy duty use and carry substantial loads.</li>
                            <li><strong>Safety:&nbsp;</strong>Often equipped with safety features to ensure stable tipping operations.</li>
                            </ul>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'columns-puff',
                variant: 'image-left',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Curtain-Side-3-image(960x732-crop).jpg',
                        title: 'Curtain-side Vans',
                        content: `
                            <p>Curtain-side vans have a rigid roof and rear doors but flexible PVC curtain sides that can be pulled back. This design allows for unobstructed side access, making it easier to load huge palletised goods.</p>
                            <p><strong>Key Features:</strong></p>
                            <ul>
                            <li><strong>Full Side Access:&nbsp;</strong>Ideal for loading and unloading long items or pallets.</li>
                            <li><strong>Weather Protection:&nbsp;</strong>The durable curtains protect the cargo from elements while keeping it secure.</li>
                            <li><strong>Flexibility:&nbsp;</strong>Combines the security of a box van with the accessibility of a flatbed.</li>
                            </ul>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'columns-puff',
                variant: 'image-right',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Low-Loader-1-image(960x732-crop).jpg',
                        title: 'Low Loader Vans',
                        content: `
                            <p>Low loader vans are characterised by their low floor height, which significantly reduces the loading angle. This makes them perfect for transporting wheeled equipment, furniture and heavy goods without the need for a tail lift.</p>
                            <p><strong>Key Features:</strong></p>
                            <ul>
                            <li><strong>Low Loading Height:&nbsp;</strong>Simplifies the loading process, reducing physical strain and loading times.</li>
                            <li><strong>High Volume:&nbsp;</strong>Offers a large cargo area, maximising the amount of goods you can transport.</li>
                            <li><strong>Enhanced Stability:&nbsp;</strong>The lower centre of gravity improves handling and driving stability.</li>
                            </ul>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'contact-section'
            }
        ]
    },
    {
        slug: 'clean-air-zones-explained',
        title: 'Clean Air Zones Explained',
        excerpt: 'Clean air zones are an initiative by the UK government to tackle air pollution in major cities. Find out what this means for you.',
        image: '/uploads/guide-1.jpg',
        headerImage: '/uploads/CAZ-Website-Banner-High-Quality-image(.html).jpg',
        headerTitle: 'Clean Air Zones Explained',
        content: [
            {
                type: 'accent-text',
                theme: 'red',
                layout: 'one-column',
                spacing: 'short',
                content: `
                    <div class="band ">
                    <div class="row">
                    <div class="medium-12 large-12 columns">
                    <div class="row ">
                    <div class="small-12 medium-12 large-12 columns ">
                    <h1 style="text-align: center;">Beat the charge! Check your van is Clean Air Zone Friendly</h1>
                    </div>
                    </div>
                    </div>
                    </div>
                    </div>
                `
            },
            {
                type: 'accent-text',
                theme: 'light-blue',
                layout: 'two-column',
                spacing: 'short',
                content: `
                    <h2>Where are the live Clean Air Zones in the UK?</h2>
                    <ul>
                    <li>Bristol (Since November 2022)</li>
                    <li>Bath (Since March 2021)</li>
                    <li>Newcastle &amp; Gateshead (Launched in January 2023)</li>
                    <li>Sheffield (Launched in February 2023)</li>
                    <li>Portsmouth (Since November 2021)</li>
                    <li>Birmingham (Since June 2021)</li>
                    <li>Bradford (Since September 2022)</li>
                    </ul>
                `
            },
            {
                type: 'accent-text',
                theme: 'dark-blue', // Using a trick here - re-using layout properly would require updating the block definition to support multiple text areas in one block or just using html. The original HTML had two divs. I'll just use another block.
                layout: 'one-column', // Actually I can put both in one block if I use custom HTML but the structure asks for specific rendering. The previous one I used `light-blue`. I'll add another block for the second column part if I can't fit it.
                // Wait, `layout: 'two-column'` implies it splits content? My implementation of AccentTextBlock handles 'one-column', 'two-column', 'three-column'.
                // If I pass content, does it split it? No, `AccentTextBlock` implementation just renders `dangerouslySetInnerHTML`.
                // So if I want two columns I need to pass the HTML for two columns or rely on the CSS grid in `AccentTextBlock`.
                // My `AccentTextBlock.tsx` uses `grid-template-columns`. But it expects the children to be grid items.
                // The `content` prop is a single string.
                // If I pass one string, it will be one grid item.
                // So `AccentTextBlock` as implemented might not easily support "Two separate rich text columns" unless I act careful.
                // Let's look at `AccentTextBlock.tsx`. It maps `themes`. It renders `<div className="text theme-..."> ... </div>`.
                // It does NOT support multiple children content strings.
                // It seems the original HTML had two sibling divs: `<div class="text theme-light-blue">...</div>` and `<div class="text theme-dark-blue">...</div>` inside one section.
                // My data structure `AccentTextBlock` has `theme`.
                // So I should probably use TWO `AccentTextBlock`s? But they would be stacked vertically if I do that.
                // If I want them side-by-side, I need a new block type or modify `AccentTextBlock` to accept an array of contents/themes.
                // For now, I will just stack them or put them in one `AccentTextBlock` but that limits me to one theme.
                // Let's just stack them for simplicity as side-by-side require more complex data structure I haven't fully built.
                // OR, I can use `layout: 'two-column'` and put the content in one string? No, they have different themes.
                // I'll stick to stacking them for now.
                spacing: 'short',
                content: `
                    <h2>Areas considering clean air zones:</h2>
                    <ul style="list-style-type: disc;">
                    <li>Southampton (Non-charging CAZ in place since 2017)</li>
                    <li>York (Non-charging CAZ, in place since 2020)</li>
                    <li>Greater Manchester (under review)</li>
                    <li>Cambridge</li>
                    <li>Sefton</li>
                    <li>Warrington</li>
                    </ul>
                    <p>&nbsp;</p>
                `
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2>Costs on entry and classification</h2>
                    <p>Different localities will have set vehicle emission criteria depending on their government commitment to reducing the cities overall pollution contribution. Coupled with this, there are 4 types of CAZ classifications:</p>
                    <p><strong>Class A</strong>&nbsp;&ndash; Buses, coaches, taxis, private hire vehicles.</p>
                    <p><strong>Class B</strong>&nbsp;&ndash; Buses, coaches, taxis, private hire vehicles, heavy goods vehicles.</p>
                    <p><strong>Class C</strong>&nbsp;&ndash; Buses, coaches, taxis, private hire vehicles, heavy goods vehicles, vans, minibuses.</p>
                    <p><strong>Class D</strong>&nbsp;&ndash; Buses, coaches, taxis, private hire vehicles, heavy goods vehicles, vans, minibuses, cars, the local authority has the option to include motorcycles.</p>
                `
            },
            {
                type: 'columns-puff',
                variant: 'image-grid',
                spacing: 'short',
                gridColumns: 1,
                items: [
                    {
                        image: '/uploads/Clean%20Air%20Zone%20Pricing-image().png',
                        imageWidth: 1440,
                        imageHeight: 1098
                    }
                ]
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2><strong>Euro Emissions Classifications and what they mean</strong></h2>
                    <p>Evaluating what euro classifications mean and whether your vehicle is affected under these newly implemented CAZ schemes can be tricky to navigate. Fortunately, at Vanaways we only sell brand new euro 6 emission compliant vans. Meaning that for most of the active zones you won&rsquo;t have to pay any charges when driving through them.</p>
                    <p>See the below classification key to help you identify which euro emission standards your vehicle falls under:</p>
                    <ul>
                    <li>Euro 1 &ndash; Vehicles registered from 31<sup>st</sup>&nbsp;December 1992</li>
                    <li>Euro 2 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 1997</li>
                    <li>Euro 3 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 2001</li>
                    <li>Euro 4 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 2006</li>
                    <li>Euro 5 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 2011</li>
                    <li>Euro 6 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 2015</li>
                    </ul>
                `
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                      <div class="row ">
                        <div class="small-12 medium-12 large-12 columns ">
                        <h2><strong>Clean air zone vehicle exemptions</strong></h2>
                        <p>Most clean air zone locations will have similar compliance values in place across different euro emission standards. As a rule of thumb, the below vehicles are exempt from the daily charges.</p>
                        <ul>
                        <li>Euro 4, 5 and 6 petrol vehicles, roughly 2006 upwards</li>
                        <li>Euro 6 diesel vehicles, roughly end of 2015 onwards.</li>
                        <li>Fully electric and hydrogen fuel cell vehicles.</li>
                        <li>Modified or retrofitted vehicles registered with the Energy Saving Trust&rsquo;s Clean Vehicle Retrofit Accreditation Scheme (CVRAS).</li>
                        <li>Motorbikes.</li>
                        </ul>
                        <p>Certain localities may have their own emission standards in place depending on specific vehicle types and harmful gas limits. The best way to see if your vehicle is compliant across the different active Clean Air Zones is via the government&nbsp;<a href="https://www.gov.uk/clean-air-zones" target="_blank" rel="noopener">check your vehicle tool</a>.</p>
                        <p>&nbsp;</p>
                        </div>
                        </div>
                        <div class="row ">
                        <div class="small-12 medium-12 large-12 columns ">
                        <h2><strong>Examples of Exempt Vehicles</strong></h2>
                        <p>All of the vans we sell are euro 6 emission compliant, EV&rsquo;s and CAZ friendly, see the below examples of some of the exempt vans we sell!</p>
                        </div>
                        </div>
                `
            },
            {
                type: 'columns-puff',
                variant: 'image-grid',
                spacing: 'short',
                gridColumns: 4,
                items: [
                    { image: '/uploads/CAZ%20-%20Exempt%20Vans-High-Quality-image().jpg', imageWidth: 1440, imageHeight: 1098 },
                    { image: '/uploads/CAZ%20-%20Exempt%20Vans%20copy%20copy-High-Quality-image().jpg', imageWidth: 1440, imageHeight: 1098 },
                    { image: '/uploads/CAZ%20-%20Exempt%20Vans%20copy-High-Quality-image().jpg', imageWidth: 1440, imageHeight: 1098 },
                    { image: '/uploads/CAZ%20-%20Exempt%20Vans%20copy%20copy%20copy-High-Quality-image().jpg', imageWidth: 1440, imageHeight: 1098 }
                ]
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                     <h2><strong>Government Funding</strong></h2>
                    <p>Due to the government commitment to improving air quality in major cities, there is various support available to both individuals and business owners affected by the clean air zone schemes. The&nbsp;<a href="https://www.gov.uk/government/organisations/office-for-zero-emission-vehicles" target="_blank" rel="noopener">Office for Zero Emission Vehicles</a>&nbsp;are a governmental team working to support the take-up of zero emission vehicles and funding to improve the UK charge point infrastructure.</p>
                    <p>Most of the participating local authorities will be partnered with the&nbsp;<a href="https://www.cleanairfund.org/" target="_blank" rel="noopener">Clean Air Fund</a>&nbsp;who are offering discounts towards sustainable travel alternatives and vehicle upgrades.</p>
                    <p>If your van is not compliant, you may be eligible to get up to &pound;4500 in government funding to upgrade/replace your vehicle. Alongside this, you may be eligible for an exemption; primarily aimed at those who have wheelchair accessible taxis or business owners/residents whose vehicles are registered within the clean air zone (private car, taxi, vans).</p>
                `
            },
            {
                type: 'accent-text',
                theme: 'red',
                layout: 'one-column',
                spacing: 'short',
                content: `
                    <p>In Bristol there is financial assistance available for SMEs and self-employed businesses that meet at least two of the following criteria:</p>
                    <ul>
                    <li>the annual turnover must be no more than &pound;36 million.</li>
                    <li>the balance sheet total must be no more than &pound;18 million.</li>
                    <li>the average number of employees must be no more than 250.</li>
                    </ul>
                    <p>All SMEs that meet this threshold of criteria will be prioritised for these business grants in the first round of funding. Support may be extended to businesses and organisations outside of the zone subject to the level of interest received by Bristol council.</p>
                    <p>Both Bath and Portsmouth have closed applications for funding. However, Bristol, Birmingham, Bradford, Sheffield, and Newcastle &amp; Gateshead are still open for applications.</p>
                    <p>For more information, click below.</p>
                `
            },
            {
                type: 'columns-puff',
                variant: 'image-carousel', // Use carousel for the slides
                spacing: 'short',
                items: [
                    { image: '/uploads/Slide-2-image().jpg', imageWidth: 1440, imageHeight: 1098 },
                    { image: '/uploads/Slide-3-image().jpg', imageWidth: 1440, imageHeight: 1098 },
                    { image: '/uploads/Slide-1-image().jpg', imageWidth: 1440, imageHeight: 1098 },
                    { image: '/uploads/Slide-4-image().jpg', imageWidth: 1440, imageHeight: 1098 },
                    { image: '/uploads/Slide-5-image().jpg', imageWidth: 1440, imageHeight: 1098 }
                ]
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2>What can Vanaways do for you?</h2>
                    <p>As a company, Vanaways we are committed to improving our environmental sustainability within our organisation and business operations.</p>
                    <p>We only supply brand new vans which are either euro 6 emission compliant or electric vehicles (EV&rsquo;s), making them clean air zone compatible.</p>
                    <p>Submit an enquiry online or give us a call on 0117 421 7729 to see how we can help you get into your new van!</p>
                `
            },
            {
                type: 'contact-section'
            }
        ]
    },
    {
        slug: 'service-maintenance',
        title: 'Service & Maintenance',
        excerpt: 'We have teams of technicians who can service and maintain your vehicle to the highest standards. We can also provide a courtesy van while yours is with us.',
        image: '/uploads/guide-2.jpg',
        headerImage: '/uploads/service-maintenance-banner-image(.html).jpg',
        content: [
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2><strong>How often should you service your van?</strong></h2>
                    <p>Most manufacturers recommend that you service your van every 12,000 miles or every 12 months, whichever comes first. However, this can vary depending on the make and model of your vehicle, so it's always best to check your owner's manual.</p>
                    <p>Regular servicing helps to identify any potential issues before they become major problems, saving you time and money in the long run. It also helps to maintain the resale value of your vehicle.</p>
                `
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2><strong>Servicing Electric Vehicles</strong></h2>
                    <p>Electric vehicles (EVs) have fewer moving parts than traditional internal combustion engine (ICE) vehicles, which means they generally require less maintenance. However, they still need to be serviced regularly to ensure that the battery, motor, and other components are working correctly.</p>
                    <p>During an EV service, technicians will check the battery health, charging system, brakes, tyres, and suspension. They will also perform any necessary software updates.</p>
                `
            },
            {
                type: 'columns-puff',
                variant: 'image-left',
                spacing: 'short',
                items: [
                    {
                        image: '/uploads/Service-Maintenance-image(960x732-crop).jpg',
                        title: 'Benefits of a Service & Maintenance Plan',
                        content: `
                            <p>Taking out a service and maintenance plan can provide you with peace of mind knowing that your vehicle is being looked after by professionals. It also allows you to spread the cost of servicing over a period of time, making it more manageable.</p>
                            <ul>
                            <li><strong>Cost savings:&nbsp;</strong>Plans often offer discounted rates on parts and labour.</li>
                            <li><strong>Convenience:&nbsp;</strong>We can arrange for your vehicle to be collected and delivered, minimizing downtime.</li>
                            <li><strong>Expertise:&nbsp;</strong>Our technicians are fully trained and experienced in working on all makes and models of vans.</li>
                            </ul>
                        `,
                        imageWidth: 960,
                        imageHeight: 732
                    }
                ]
            },
            {
                type: 'single-text',
                spacing: 'short',
                alignment: 'left',
                content: `
                    <h2>The Process</h2>
                    <p>Booking a service with Vanaways is easy. Simply give us a call or fill out our online booking form. We will arrange a convenient time for you to bring your vehicle in, or we can collect it from your home or workplace.</p>
                    <p>We will keep you informed throughout the process and let you know if any additional work is required. Once the service is complete, we will return your vehicle to you, fully valeted and ready to go.</p>
                `
            },
            {
                type: 'contact-section'
            }
        ]
    },
    {
        slug: 'the-complete-guide-to-van-leasing-with-maintenance',
        title: 'The Complete Guide To Van Leasing With Maintenance',
        excerpt: 'Benefit from maintenance services when you lease a Van from Vanaways Leasing today...',
        image: '/uploads/guide-3.jpg',
        headerImage: '/uploads/pexels-cottonbro-4489749.jpg',
        content: [
            {
                type: 'single-text',
                spacing: 'medium',
                alignment: 'left',
                content: `
                     <div class="blog-content-inner">
                        <p>If you choose to lease your next van it can be even more cost effective to include the service and maintenance package within your agreement.&nbsp;</p>
                        <p>Maintaining your vehicle can soon add up, including it within your agreement ensures you have it all covered within one fixed monthly cost.&nbsp;</p>
                        <p>Here&rsquo;s all you need to know about leasing with maintenance.&nbsp;</p>
                        <h2>What is included?</h2>
                        <p>Including maintenance can be a great idea, fixed monthly costs that cover you for the most common and costs associated with running any vehicle.&nbsp;</p>
                        <p>What is included:</p>
                        <h3>MOT</h3>
                        <p>MOTs are included for the full length of the agreement, for new vans the first is due after 3 years.&nbsp;</p>
                        <h3>Servicing</h3>
                        <p>Routine servicing is included for the full term of the agreement, as part of any lease agreement you need to service the vehicle in accordance to the manufacturers schedule.</p>
                        <h3>Breakdown</h3>
                        <p>Breakdown cover is included which is essential to keep drivers mobile, most manufacturers offer 1 year&rsquo;s free cover but including a full maintenance package ensures you have cover for the full period of the contract.&nbsp;</p>
                        <p>&nbsp;</p>
                        <h2>What isn&rsquo;t included?</h2>
                        <p>Always make sure you&rsquo;re well informed about what is and isn&rsquo;t included in the maintenance package.</p>
                        <p>Normally the below aren&rsquo;t included:</p>
                        <h3>Bodywork repairs</h3>
                        <p>Wear and tear are completely normal especially during a long lease, however, when damage occurs as a result of an accident you will usually need to cover the repair costs although this is often covered by your insurance cover.&nbsp;</p>
                        <h3><strong>Glass repairs</strong></h3>
                        <p>Stone chips or windscreen repairs/repalcements aren't included, these though are normally included within your insurance cover.&nbsp;</p>
                        <h3>Insurance</h3>
                        <p>You must insure your vehicle regardless of what type of finance you take, normally insurance is not included within the maintenance package.</p>
                        <p>We understand that everyone&rsquo;s requirements are different which is why our expert team is on hand to advise you on the best models and offer competitive rates. <a href="../contact.html">Get in touch</a> with us today for more information.</p>
                    </div>
                `
            },
            {
                type: 'contact-section'
            }
        ]
    },
    {
        slug: 'end-of-contract',
        title: 'End of Contract',
        excerpt: 'Everything you need to know about taking care of your lease vehicle.',
        image: '/uploads/guide-1.jpg',
        // headerImage: '', // No specific header image found in HTML, uses default or empty
        content: [
            {
                type: 'single-text',
                spacing: 'medium',
                alignment: 'left',
                content: `
                    <div class="blog-content-inner">
                        <p>At the&nbsp;end of the leasing<strong>&nbsp;</strong>period, the vehicle is simply returned, checked over and payments cease, leaving you free to lease another car.</p>
                        <p>In the lead-up to the end of your lease, we recommend you take the following steps to ensure that your vehicle is in excellent condition for when it is returned to your finance company.</p>
                        <p>Re-read the BVRLA&rsquo;s Fair Wear and Tear Guidelines along with those of your finance company and give yourself enough time to act on and repair anything that requires attention.</p>
                        <p>Gather together any necessary documentation required for hand-back, these could include:</p>
                        <ul>
                        <li>All sets of keys</li>
                        <li>The service book</li>
                        <li>A copy of the MOT record (if applicable)</li>
                        <li>The operation manual</li>
                        </ul>
                        <p>The assessor will note the condition of the car and the mileage and you will be asked to sign a returns form and a copy will be given to you to keep.</p>
                        <p>You may be liable to pay some degree of fine if there is damage beyond what is considered reasonable so it is worth investing time and due care in the maintenance of your leased vehicle. Similarly, should you drive over the agreed mileage limit an excess mileage fee (charged per mile) will be charged as outlined in your agreement.</p>
                    </div>
                `
            },
            {
                type: 'contact-section'
            }
        ]
    },
    {
        slug: 'fair-wear-tear-guide',
        title: 'Fair Wear and Tear Guide',
        excerpt: 'The fair wear and tear guide is produced by the British Vehicle Rental and Leasing Association (BVRLA) and offers an industry-standard description of acceptable levels of fair wear and tear.',
        image: '/uploads/guide-2.jpg',
        headerImage: '/uploads/AdobeStock_181296475%20(2.html)-image().jpg',
        content: [
            {
                type: 'single-text',
                spacing: 'medium',
                alignment: 'left',
                content: `
                    <h2>End of your lease agreement</h2>
                    <p>At the end of your lease agreement if the vehicle is being returned to the funder ( e.g Contract Hire &amp; Finanace Lease) it's condition needs to be to the standard as outlined in the BVRLA and finance company&rsquo;s fair wear and tear guidelines.</p>
                    <p>A representative from the finance provider will collect your vehicle and check its overall condition. All damage will be recorded, and in the event that the vehicle is returned in poorer condition than &lsquo;fair wear and tear&rsquo; allows, you may be charged.</p>
                    <p>The fair wear and tear guide is produced by the British Vehicle Rental and Leasing Association (BVRLA) and offers an industry-standard description of acceptable levels of fair wear and tear. We recommend that you read this information both at the start and again towards the end of your car lease.&nbsp;</p>
                    <p>For more information from the BVRLA please see here <a href="https://www.bvrla.co.uk/guidance/fair-wear-tear.html">BVRLA</a></p>
                    <p>Each finance company also produces its own set of fair wear and tear guidelines which we also recommend you read, below is some main points to consider.&nbsp;</p>
                `
            },
            {
                type: 'accent-text',
                theme: 'dark-blue',
                layout: 'one-column',
                spacing: 'medium',
                content: `
                    <h2>Appraising your vehicle:</h2>
                    <ul>
                    <li>Appraise your vehicle a few weeks before its due to be returned to allow time to carry out any repairs that maybe required.</li>
                    <li>Be honest, ask someone for a second opinion.&nbsp;</li>
                    <li>Do so in good light, doing so in poor light can lead to things being missed.&nbsp;</li>
                    <li>Always best to appraise the car once in a clean condition.</li>
                    <li>Inspect and check all controls, lights and equipment.</li>
                    <li>Check all tyres including any spare tyre to ensure not damaged.</li>
                    <li>Check the funders alloy damage charges, they can often be a fixed cost and less than getting them repaired.&nbsp;</li>
                    </ul>
                `
            },
            {
                type: 'accent-text',
                theme: 'red',
                layout: 'one-column',
                spacing: 'medium',
                content: `
                    <h2>Ensure:</h2>
                    <ul>
                    <li>Your vehicle has been maintained according to manufacturer standards.</li>
                    <li>Electronic features are working correctly.</li>
                    <li>You have a full set of keys and documentation.</li>
                    <li>The interior is in good condition.</li>
                    <li>The exterior has only minor surface damage.</li>
                    </ul>
                `
            },
            {
                type: 'accent-text',
                theme: 'dark-blue',
                layout: 'one-column',
                spacing: 'medium',
                content: `
                    <h2>Common Problems:</h2>
                    <ul>
                    <li>Stains, rips, tears and burns on seat.</li>
                    <li>Scratched or scuffed paintwork.</li>
                    <li>Chips and dents on the bodywork.</li>
                    <li>Damage to wheels and trims.</li>
                    <li>Scratches over 25mm (relative to the vehicle's age and mileage).</li>
                    <li>Scratches under 25mm (where the primer and bare metal is showing).</li>
                    <li>Accident damage and dents.</li>
                    <li>Missing sets of keys.</li>
                    </ul>
                `
            },
            {
                type: 'contact-section'
            }
        ]
    }
];

export const getGuideBySlug = (slug: string) => {
    return guides.find(guide => guide.slug === slug);
}
