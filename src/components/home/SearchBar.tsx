'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { getCloudinaryUrl } from '@/lib/cloudinary'

const makes = [
    { value: "1", label: "ABARTH" },
    { value: "2", label: "ALFA ROMEO" },
    { value: "3", label: "ALPINE" },
    { value: "4", label: "ASTON MARTIN" },
    { value: "5", label: "AUDI" },
    { value: "63", label: "BAC" },
    { value: "6", label: "BENTLEY" },
    { value: "7", label: "BMW" },
    { value: "65", label: "BYD" },
    { value: "73", label: "CADILLAC" },
    { value: "8", label: "CATERHAM" },
    { value: "78", label: "CHANGAN" },
    { value: "79", label: "CHERY" },
    { value: "60", label: "CHEVROLET" },
    { value: "9", label: "CITROEN" },
    { value: "57", label: "CUPRA" },
    { value: "10", label: "DACIA" },
    { value: "11", label: "DS" },
    { value: "12", label: "FERRARI" },
    { value: "13", label: "FIAT" },
    { value: "66", label: "FISKER" },
    { value: "14", label: "FORD" },
    { value: "80", label: "GEELY" },
    { value: "59", label: "GENESIS" },
    { value: "76", label: "GWM" },
    { value: "62", label: "GWM ORA" },
    { value: "15", label: "HONDA" },
    { value: "16", label: "HYUNDAI" },
    { value: "61", label: "INEOS" },
    { value: "17", label: "INFINITI" },
    { value: "75", label: "JAECOO" },
    { value: "18", label: "JAGUAR" },
    { value: "19", label: "JEEP" },
    { value: "68", label: "KGM" },
    { value: "20", label: "KIA" },
    { value: "21", label: "LAMBORGHINI" },
    { value: "22", label: "LAND ROVER" },
    { value: "74", label: "LEAPMOTOR" },
    { value: "24", label: "LEXUS" },
    { value: "25", label: "LOTUS" },
    { value: "27", label: "MAHINDRA" },
    { value: "28", label: "MASERATI" },
    { value: "64", label: "MAXUS" },
    { value: "29", label: "MAZDA" },
    { value: "30", label: "MCLAREN" },
    { value: "31", label: "MERCEDES-BENZ" },
    { value: "32", label: "MG MOTOR UK" },
    { value: "33", label: "MICROCAR" },
    { value: "34", label: "MINI" },
    { value: "35", label: "MITSUBISHI" },
    { value: "58", label: "MOKE" },
    { value: "36", label: "MORGAN" },
    { value: "37", label: "NISSAN" },
    { value: "67", label: "OMODA" },
    { value: "38", label: "PEUGEOT" },
    { value: "55", label: "POLESTAR" },
    { value: "39", label: "PORSCHE" },
    { value: "40", label: "RENAULT" },
    { value: "41", label: "ROLLS-ROYCE" },
    { value: "42", label: "SEAT" },
    { value: "70", label: "SERES" },
    { value: "69", label: "SILENCE" },
    { value: "43", label: "SKODA" },
    { value: "72", label: "SKYWELL" },
    { value: "44", label: "SMART" },
    { value: "45", label: "SSANGYONG" },
    { value: "46", label: "SUBARU" },
    { value: "47", label: "SUZUKI" },
    { value: "48", label: "TESLA" },
    { value: "49", label: "TOYOTA" },
    { value: "50", label: "VAUXHALL" },
    { value: "51", label: "VOLKSWAGEN" },
    { value: "52", label: "VOLVO" },
    { value: "71", label: "XEV" },
    { value: "77", label: "XPENG" }
]

const bodyTypes = [
    "Pickup",
    "Luton",
    "Low Loaders",
    "Car Derived Van",
    "Combi Van",
    "Curtain Side",
    "Double Cab Dropside",
    "Double Cab Tipper",
    "Panel Van Large",
    "Panel Van Medium",
    "Panel Van Small",
    "Single Cab Dropside",
    "Single Cab Tipper"
]

const models: { [key: string]: string[] } = {
    "1": ["595", "695"], // ABARTH
    "2": ["Giulia", "Stelvio", "Tonale"], // ALFA ROMEO
    "3": ["A110"], // ALPINE
    "4": ["DB11", "DBS", "DBX", "Vantage"], // ASTON MARTIN
    "5": ["A1", "A3", "A4", "A5", "A6", "Q2", "Q3", "Q4 e-tron", "Q5", "Q7", "Q8"], // AUDI
    "6": ["Bentayga", "Continental GT", "Flying Spur"], // BENTLEY
    "7": ["1 Series", "2 Series", "3 Series", "4 Series", "5 Series", "X1", "X3", "X5", "i4", "iX"], // BMW
    "9": ["Berlingo", "Dispatch", "Relay", "C3", "C4", "C5 Aircross"], // CITROEN
    "10": ["Duster", "Jogger", "Sandero"], // DACIA
    "13": ["500", "Panda", "Tipo", "Ducato", "Scudo", "Doblo"], // FIAT
    "14": ["Transit", "Transit Custom", "Transit Connect", "Transit Courier", "Ranger", "Fiesta Van"], // FORD
    "15": ["Civic", "CR-V", "HR-V", "Jazz", "ZR-V"], // HONDA
    "16": ["i10", "i20", "i30", "Tucson", "Santa Fe", "Ioniq 5", "Kona"], // HYUNDAI
    "18": ["E-PACE", "F-PACE", "I-PACE", "XE", "XF"], // JAGUAR
    "19": ["Compass", "Renegade", "Wrangler"], // JEEP
    "20": ["Ceed", "Niro", "Picanto", "Sportage", "Sorento", "EV6", "PV5"], // KIA
    "22": ["Defender", "Discovery", "Discovery Sport", "Range Rover", "Range Rover Evoque", "Range Rover Sport", "Range Rover Velar"], // LAND ROVER
    "24": ["ES", "NX", "RX", "UX", "RZ"], // LEXUS
    "29": ["2", "3", "6", "CX-30", "CX-5", "CX-60", "MX-30", "MX-5"], // MAZDA
    "31": ["A-Class", "C-Class", "E-Class", "G-Class", "GLA", "GLC", "GLE", "Sprinter", "Vito", "Citan"], // MERCEDES-BENZ
    "32": ["HS", "MG3", "MG4", "MG5", "ZS"], // MG MOTOR UK
    "34": ["Clubman", "Countryman", "Hatch"], // MINI
    "35": ["Eclipse Cross", "Outlander", "L200", "ASX"], // MITSUBISHI
    "37": ["Juke", "Leaf", "Qashqai", "X-Trail", "Primastar", "Interstar", "Townstar", "Navara"], // NISSAN
    "38": ["208", "2008", "308", "3008", "508", "5008", "Partner", "Expert", "Boxer", "Rifter"], // PEUGEOT
    "39": ["911", "Cayenne", "Macan", "Panamera", "Taycan"], // PORSCHE
    "40": ["Clio", "Captur", "Arkana", "Austral", "Megane", "Zoe", "Trafic", "Master", "Kangoo"], // RENAULT
    "42": ["Arona", "Ateca", "Ibiza", "Leon", "Tarraco"], // SEAT
    "43": ["Fabia", "Kamiq", "Karoq", "Kodiaq", "Octavia", "Scala", "Superb"], // SKODA
    "44": ["ForTwo", "ForFour", "#1"], // SMART
    "45": ["Korando", "Musso", "Rexton", "Tivoli"], // SSANGYONG
    "46": ["Forester", "Outback", "XV"], // SUBARU
    "47": ["Ignis", "Swift", "Vitara", "S-Cross", "Across", "Jimny"], // SUZUKI
    "48": ["Model 3", "Model S", "Model X", "Model Y"], // TESLA
    "49": ["Aygo X", "Yaris", "Corolla", "C-HR", "RAV4", "Hilux", "Proace", "Proace City", "Land Cruiser"], // TOYOTA
    "50": ["Corsa", "Astra", "Mokka", "Crossland", "Grandland", "Vivaro", "Movano", "Combo"], // VAUXHALL
    "51": ["Golf", "Polo", "Tiguan", "T-Roc", "ID.3", "ID.4", "Transporter", "Crafter", "Caddy", "Amarok"], // VOLKSWAGEN
    "52": ["S60", "S90", "V60", "V90", "XC40", "XC60", "XC90"], // VOLVO
    "64": ["Deliver 9", "e-Deliver 3", "e-Deliver 9", "T90EV"], // MAXUS
}

export function SearchBar() {
    const router = useRouter()
    const [selectedMake, setSelectedMake] = React.useState("")
    const [availableModels, setAvailableModels] = React.useState<string[]>([])

    const handleMakeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const makeValue = event.target.value
        setSelectedMake(makeValue)
        setAvailableModels(models[makeValue] || [])
    }

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const params = new URLSearchParams()

        // Add all form fields to query params
        formData.forEach((value, key) => {
            if (value) {
                params.append(key, value as string)
            }
        })

        router.push(`/search?${params.toString()}`)
    }

    return (
        <div className="full-header-intro-search ctr-triple">
            <div id="search-bar" className="search-bar">
                <div className="quick-search">
                    <div className="search-tabs">
                        <div className="search-tab search-all active">
                            <h4>All Vans</h4>
                        </div>
                    </div>
                    <div className="search-form ctr">
                        <form className="form" onSubmit={handleSearch} id="search-form">
                            <h1 className="h4 bold">Vehicle Search:</h1>
                            <input suppressHydrationWarning type="hidden" id="search-type" name="search-type" value="van" />
                            <input suppressHydrationWarning className="form-control" id="in_stock_field" name="offers" type="hidden" value="" />
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="make" className="visuallyhidden">Make</label>
                                    <select
                                        suppressHydrationWarning
                                        className="form-control select-css"
                                        name="make"
                                        value={selectedMake}
                                        onChange={handleMakeChange}
                                    >
                                        <option value="">Make (any)</option>
                                        {makes.map((make) => (
                                            <option key={make.value} value={make.value}>{make.label}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="model" className="visuallyhidden">Model</label>
                                    <select suppressHydrationWarning className="form-control select-css" name="model" defaultValue="">
                                        <option value="">Model (any)</option>
                                        {availableModels.map((model, index) => (
                                            <option key={index} value={model}>{model}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="body_type" className="visuallyhidden">Type</label>
                                    <select suppressHydrationWarning className="form-control select-css" name="van_size" defaultValue="">
                                        <option value="">Bodytype (any)</option>
                                        {bodyTypes.map((type, index) => (
                                            <option key={index} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group" style={{ flex: 0 }}>
                                    <button suppressHydrationWarning className="button button-square button-hover search-button" id="search-button">
                                        <svg className="icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">
                                            <path d="M638.624,352.8,635,349.179A7.731,7.731,0,1,0,633.179,351l3.626,3.627a1.286,1.286,0,0,0,1.819-1.819Zm-15.052-8.091a5.143,5.143,0,1,1,5.143,5.143A5.149,5.149,0,0,1,623.571,344.714Z" transform="translate(-621 -337)" fill="currentColor" />
                                        </svg>
                                        &nbsp;Search
                                    </button>
                                </div>
                            </div>
                            <button suppressHydrationWarning className="text-link arrow search-button" id="search-button-header">Search</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
