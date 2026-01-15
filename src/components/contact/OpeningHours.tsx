const openingHours = [
    { day: "Mon - Fri", hours: "8am - 6pm" },
    { day: "Saturday", hours: "8am - 1pm" },
    { day: "Sunday", hours: "By Appointment" }
]

export const OpeningHours = () => {
    return (
        <div className="opening-times">
            <h4>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22">
                    <path id="Subtraction_2" data-name="Subtraction 2" d="M2928.382,22a11,11,0,1,1,11-11A11.012,11.012,0,0,1,2928.382,22Zm-.27-17.612a1.836,1.836,0,0,0-1.833,1.834v5.385a1.841,1.841,0,0,0,1.2,1.721l4.892,1.791a1.812,1.812,0,0,0,.63.113,1.834,1.834,0,0,0,.63-3.556l-3.688-1.351v-4.1A1.835,1.835,0,0,0,2928.113,4.388Z" transform="translate(-2917.382)" fill="#e92a3e"></path>
                </svg>
                Opening Hours
            </h4>
            <div className="opening-times-inner">
                <ul className="layout">
                    {openingHours.map((item, index) => (
                        <li key={index}>{item.day}</li>
                    ))}
                </ul>
                <ul className="layout">
                    {openingHours.map((item, index) => (
                        <li key={index}>{item.hours}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
