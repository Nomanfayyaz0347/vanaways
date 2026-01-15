import React from 'react'

interface TeamMemberProps {
    name: string;
    role: string;
    image: string;
    email?: string;
    phone?: string;
    linkedin?: string;
    order?: number;
}

export const TeamMemberCard: React.FC<TeamMemberProps> = ({ name, role, image, email, phone, linkedin, order }) => {
    return (
        <div className="team-grid-item" style={{ order: order || 99 }}>
            <div className="contact-info">
                <img src={image} alt={name} loading="lazy" />
                <div className="contact-header">
                    <div className="contact-name">
                        <h3>{name}</h3>
                        <h4>{role}</h4>
                    </div>
                    {linkedin && (
                        <div className="contact-social">
                            <a href={linkedin} target="_blank" rel="noopener noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16.064" height="16.064" viewBox="0 0 16.064 16.064">
                                    <path id="linkedin-white" d="M14.876,0H1.185A1.173,1.173,0,0,0,0,1.158V14.9a1.173,1.173,0,0,0,1.185,1.16h13.69A1.174,1.174,0,0,0,16.064,14.9V1.158A1.174,1.174,0,0,0,14.876,0ZM4.765,13.688H2.381V6.024H4.765ZM3.573,4.975A1.382,1.382,0,1,1,4.955,3.593,1.382,1.382,0,0,1,3.573,4.975Zm10.12,8.713H11.307V9.959c0-.888-.016-2.032-1.239-2.032C8.829,7.927,8.64,8.9,8.64,9.9v3.792H6.26V6.024H8.544V7.068h.033a2.5,2.5,0,0,1,2.255-1.239c2.41,0,2.859,1.588,2.859,3.652v4.2Z" fill="#114598"></path>
                                </svg>
                            </a>
                        </div>
                    )}
                </div>
                <div className="contact-links">
                    {email && (
                        <div className="contact-links-email">
                            <a href={`mailto:${email}`} target="_blank" rel="noopener noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14.937" height="10.643" viewBox="0 0 14.937 10.643">
                                    <g id="email_8_" data-name="email (8)" transform="translate(0 -33.085)">
                                        <path id="Path_483" data-name="Path 483" d="M164.476,48.857c0-.017.012-.034.011-.051L159.929,53.2l4.553,4.252c0-.03-.006-.061-.006-.092Z" transform="translate(-149.55 -14.701)" fill="#114598"></path>
                                        <path id="Path_484" data-name="Path 484" d="M19.978,126.9l-1.861,1.79a.487.487,0,0,1-.669.005l-1.856-1.729-4.583,4.417a1.056,1.056,0,0,0,.356.071H24.194a1.055,1.055,0,0,0,.512-.141Z" transform="translate(-10.295 -87.728)" fill="#114598"></path>
                                        <path id="Path_485" data-name="Path 485" d="M13.211,39.943l6.957-6.7a1.054,1.054,0,0,0-.537-.156H6.8a1.057,1.057,0,0,0-.673.251Z" transform="translate(-5.732 0)" fill="#114598"></path>
                                        <path id="Path_486" data-name="Path 486" d="M0,52.1v8.338a1.059,1.059,0,0,0,.046.276l4.526-4.358Z" transform="translate(0 -17.781)" fill="#114598"></path>
                                    </g>
                                </svg>
                                {email}
                            </a>
                        </div>
                    )}
                    {phone && (
                        <div className="contact-links-phone">
                            <a href={`tel:${phone}`} target="_blank" rel="noopener noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" width="13.075" height="13.075" viewBox="0 0 13.075 13.075">
                                    <g id="telephone_1_" data-name="telephone (1)" transform="translate(14.715 1.593)">
                                        <g id="Group_36" data-name="Group 36" transform="translate(-14.715 -1.593)">
                                            <path id="Path_6" data-name="Path 6" d="M11,54.317a1.013,1.013,0,0,0-1.532,0c-.358.355-.716.71-1.068,1.072a.211.211,0,0,1-.295.054c-.232-.126-.479-.229-.7-.367a11.111,11.111,0,0,1-2.679-2.438,6.346,6.346,0,0,1-.96-1.538.22.22,0,0,1,.054-.283c.358-.346.707-.7,1.059-1.056a1.017,1.017,0,0,0,0-1.568c-.28-.283-.56-.56-.84-.843s-.575-.581-.867-.867a1.02,1.02,0,0,0-1.532,0c-.361.355-.707.719-1.075,1.068a1.744,1.744,0,0,0-.548,1.177A4.986,4.986,0,0,0,.4,50.877a13.04,13.04,0,0,0,2.315,3.856A14.323,14.323,0,0,0,7.46,58.443a6.86,6.86,0,0,0,2.628.764,1.926,1.926,0,0,0,1.652-.629c.307-.343.653-.656.978-.984a1.024,1.024,0,0,0,.006-1.559Q11.866,55.173,11,54.317Z" transform="translate(-0.006 -46.137)" fill="#114598"></path>
                                        </g>
                                    </g>
                                </svg>
                                {phone}
                            </a>
                        </div>
                    )}
                </div>
                <p className="contact-bio"></p>
            </div>
        </div>
    )
}
