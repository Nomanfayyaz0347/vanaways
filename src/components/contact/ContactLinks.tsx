import React from 'react'

const contactLinksData = [
    {
        type: 'tel',
        href: 'tel:0117 428 7721',
        title: 'Call Us',
        value: '0117 428 7721',
        icon: (
            <svg id="telephone_3_" data-name="telephone (3)" xmlns="http://www.w3.org/2000/svg" width="25.191" height="25.192" viewBox="0 0 25.191 25.192">
                <g id="Group_26" data-name="Group 26" transform="translate(0)">
                    <path id="Path_12" data-name="Path 12" d="M19.158,60.384a1.765,1.765,0,0,0-2.668,0c-.624.619-1.248,1.237-1.861,1.866a.368.368,0,0,1-.514.094c-.4-.22-.834-.4-1.221-.64a19.353,19.353,0,0,1-4.666-4.246A11.053,11.053,0,0,1,6.556,54.78a.384.384,0,0,1,.094-.493c.624-.6,1.232-1.221,1.845-1.84a1.772,1.772,0,0,0-.005-2.731c-.488-.493-.975-.975-1.463-1.468-.5-.5-1-1.012-1.51-1.51a1.776,1.776,0,0,0-2.668.005C2.221,47.362,1.618,48,.978,48.6a3.038,3.038,0,0,0-.954,2.05A8.684,8.684,0,0,0,.7,54.392a22.712,22.712,0,0,0,4.031,6.715,24.946,24.946,0,0,0,8.262,6.464A11.949,11.949,0,0,0,17.564,68.9a3.354,3.354,0,0,0,2.878-1.1c.535-.6,1.138-1.143,1.7-1.714a1.783,1.783,0,0,0,.01-2.715Q20.663,61.875,19.158,60.384Z" transform="translate(-0.006 -43.719)" fill="#e92a3e"></path>
                    <path id="Path_13" data-name="Path 13" d="M243.537,103.454l1.934-.33A8.683,8.683,0,0,0,238.127,96l-.273,1.945a6.711,6.711,0,0,1,5.683,5.51Z" transform="translate(-225.385 -90.967)" fill="#e92a3e"></path>
                    <path id="Path_14" data-name="Path 14" d="M251.2,4.078A14.263,14.263,0,0,0,243.027,0l-.273,1.945a12.446,12.446,0,0,1,10.532,10.207l1.934-.33A14.368,14.368,0,0,0,251.2,4.078Z" transform="translate(-230.029)" fill="#e92a3e"></path>
                </g>
            </svg>
        )
    },
    {
        type: 'email',
        href: 'mailto:leads@vanaways.co.uk',
        title: 'Email Us',
        value: '',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="27.148" height="19.089" viewBox="0 0 27.148 19.089">
                <g id="email_7_" data-name="email (7)" transform="translate(0 0)">
                    <g id="Group_30" data-name="Group 30" transform="translate(1.391 10.671)">
                        <g id="Group_29" data-name="Group 29" transform="translate(0 0)">
                            <path id="Path_15" data-name="Path 15" d="M42.427,277.251l-2.274,2.281a2.517,2.517,0,0,1-3.486,0l-2.274-2.281-8.167,8.193a2.363,2.363,0,0,0,1,.224H49.6a2.361,2.361,0,0,0,1-.224Z" transform="translate(-26.226 -277.251)" fill="#e92a3e"></path>
                        </g>
                    </g>
                    <g id="Group_32" data-name="Group 32" transform="translate(1.391 0)">
                        <g id="Group_31" data-name="Group 31">
                            <path id="Path_16" data-name="Path 16" d="M49.6,76H27.223a2.362,2.362,0,0,0-1,.224l8.727,8.756h0l2.837,2.847a.955.955,0,0,0,1.234,0l2.837-2.846v0h0l8.726-8.756A2.361,2.361,0,0,0,49.6,76Z" transform="translate(-26.228 -76)" fill="#e92a3e"></path>
                        </g>
                    </g>
                    <g id="Group_34" data-name="Group 34" transform="translate(0 1.337)">
                        <g id="Group_33" data-name="Group 33" transform="translate(0 0)">
                            <path id="Path_17" data-name="Path 17" d="M.254,101.212A2.357,2.357,0,0,0,0,102.261v14.317a2.356,2.356,0,0,0,.254,1.049l8.181-8.207Z" transform="translate(0 -101.212)" fill="#e92a3e"></path>
                        </g>
                    </g>
                    <g id="Group_36" data-name="Group 36" transform="translate(18.714 1.337)">
                        <g id="Group_35" data-name="Group 35" transform="translate(0 0)">
                            <path id="Path_18" data-name="Path 18" d="M361.114,101.21l-8.181,8.208,8.181,8.207a2.357,2.357,0,0,0,.254-1.049V102.259A2.357,2.357,0,0,0,361.114,101.21Z" transform="translate(-352.933 -101.21)" fill="#e92a3e"></path>
                        </g>
                    </g>
                </g>
            </svg>
        )
    }
]

export const ContactLinks = () => {
    return (
        <div>
            {contactLinksData.map((link, idx) => (
                <div key={idx} className={link.type === 'tel' ? 'contact-numbers' : 'email-info'}>
                    <a href={link.href} target="_blank">
                        <h4>
                            {link.icon}
                            <span>{link.title}</span> {link.value && <span className="light">{link.value}</span>}
                        </h4>
                    </a>
                </div>
            ))}
        </div>
    )
}
