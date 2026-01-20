import { IsElectricBanner } from "@/components/electric-vehicles/is-electric-for-you/IsElectricBanner";
import { IsElectricContent } from "@/components/electric-vehicles/is-electric-for-you/IsElectricContent";
import { UlezCazBanner } from "@/components/electric-vehicles/ulez-and-caz-in-e-vans/UlezCazBanner";
import { UlezCazContent } from "@/components/electric-vehicles/ulez-and-caz-in-e-vans/UlezCazContent";
import { RunningCostsBanner } from "@/components/electric-vehicles/running-costs/RunningCostsBanner";
import { RunningCostsContent } from "@/components/electric-vehicles/running-costs/RunningCostsContent";
import { ChargingElectricVansBanner } from "@/components/electric-vehicles/charging-electric-vans/ChargingElectricVansBanner";
import { ChargingElectricVansContent } from "@/components/electric-vehicles/charging-electric-vans/ChargingElectricVansContent";
import { GovGrantsBanner } from "@/components/electric-vehicles/gov-grants/GovGrantsBanner";
import { GovGrantsContent } from "@/components/electric-vehicles/gov-grants/GovGrantsContent";
import { EVanPayloadsBanner } from "@/components/electric-vehicles/e-van-payloads/EVanPayloadsBanner";
import { EVanPayloadsContent } from "@/components/electric-vehicles/e-van-payloads/EVanPayloadsContent";

export const electricVehiclePages = [
    {
        slug: 'is-electric-for-you',
        title: "Is Electric For You?",
        description: "Find out if an electric vehicle is right for your business.",
        Banner: IsElectricBanner,
        Content: IsElectricContent
    },
    {
        slug: 'ulez-and-caz-in-e-vans',
        title: "ULEZ and CAZ in E-Vans",
        description: "Learn about Ultra Low Emissions Zones (ULEZ) and Clean Air Zones (CAZ) and how they affect your fleet.",
        Banner: UlezCazBanner,
        Content: UlezCazContent
    },
    {
        slug: 'running-costs',
        title: "Running Costs of Electric Vans",
        description: "Discover the cost savings of switching to an electric van, including lower fuel and maintenance costs.",
        Banner: RunningCostsBanner,
        Content: RunningCostsContent
    },
    {
        slug: 'charging-electric-vans',
        title: "Charging Electric Vans",
        description: "Learn everything you need to know about charging your electric van at home, work, or on the road.",
        Banner: ChargingElectricVansBanner,
        Content: ChargingElectricVansContent
    },
    {
        slug: 'gov-grants',
        title: "Government Grants for Electric Vans",
        description: "Find out about government grants available for purchasing electric vans and how you can benefit.",
        Banner: GovGrantsBanner,
        Content: GovGrantsContent
    },
    {
        slug: 'e-van-payloads',
        title: "Electric Van Payloads",
        description: "Understand the payload regulations and capacity differences between electric and diesel vans.",
        Banner: EVanPayloadsBanner,
        Content: EVanPayloadsContent
    }
];
