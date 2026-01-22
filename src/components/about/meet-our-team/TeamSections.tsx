import React from 'react'
import { TeamMemberCard } from './TeamMemberCard'
import { getCloudinaryUrl } from '@/lib/cloudinary'

const teamData = [
    {
        department: "Accounts",
        order: 4,
        members: [
            {
                name: "Amy Hembrough",
                role: "Management Accountant",
                image: "/uploads/Amy%20Hembrough5-image(436x467-crop).png",
                email: "amy.hembrough@vanaways.co.uk",
                phone: "0117 370 6898",
                order: 2
            },
            {
                name: "Harriet Pope",
                role: "Management Accountant",
                image: "/uploads/Harriet5-image(436x467-crop).png",
                email: "harriet.pope@vanaways.co.uk",
                phone: "0117 374 6041",
                order: 1
            }
        ]
    },
    {
        department: "Business Development",
        order: 2,
        members: [
            {
                name: "Dean Hadden",
                role: "Business Development Manager",
                image: "/uploads/DEAN-image(436x467-crop).png",
                email: "dean.hadden@vanaways.co.uk",
                phone: "0117 457 8619",
                linkedin: "https://www.linkedin.com/in/dean-hadden-42364515b/",
                order: 99
            },
            {
                name: "Gemma Knowles-Myhill",
                role: "Business Development Manager",
                image: "/uploads/Gemma%20Knowles-Myhill-image(436x467-crop).png",
                email: "gemma.knowles-myhill@vanaways.co.uk",
                phone: "0117 457 8595",
                linkedin: "https://www.linkedin.com/in/gemma-knowles-myhill-09090383/",
                order: 99
            },
            {
                name: "Hannah Pearson",
                role: "Business Development Manager",
                image: "/uploads/Hannah%20Pearson-image(436x467-crop).jpg",
                email: "hannah.pearson@vanaways.co.uk",
                phone: "0117 428 5674",
                linkedin: "https://www.linkedin.com/in/hannah-pearson29/",
                order: 2
            },
            {
                name: "Liam Nicholas",
                role: "Business Development Director",
                image: "/uploads/Liam22-image(436x467-crop).png",
                email: "liam.nicholas@vanaways.co.uk",
                phone: "0117 428 5676",
                linkedin: "https://www.linkedin.com/in/liamnich/",
                order: 1
            },
            {
                name: "Nick Alexander",
                role: "Business Development Manager",
                image: "/uploads/NICK1-image(436x467-crop).png",
                email: "nick.alexander@vanaways.co.uk",
                phone: "0117 244 7341",
                linkedin: "https://www.linkedin.com/in/nick-alexander-38749821/",
                order: 3
            },
            {
                name: "Robert Clarke",
                role: "Business Development Executive",
                image: "/uploads/Rob%20Clarke%20BG-image(436x467-crop).png",
                role_detailed: "Business Development Executive",
                email: "robert.clarke@vanaways.co.uk",
                phone: "0117 374 1963",
                linkedin: "https://www.linkedin.com/in/robert-clarke-901425200/",
                order: 3
            }
        ]
    },
    {
        department: "Customer Service",
        order: 3,
        members: [
            {
                name: "Abigail Bush",
                role: "Senior Customer Service Advisor",
                image: "/uploads/abi5-image(436x467-crop).png",
                email: "abigail.bush@vanaways.co.uk",
                phone: "0117 235 4905",
                order: 3
            },
            {
                name: "Aimee Glover",
                role: "Customer Service Advisor",
                image: "/uploads/Aimee-image(436x467-crop).png",
                email: "aimee.glover@vanaways.co.uk",
                phone: "0117 370 6891",
                order: 5
            },
            {
                name: "Ashraful Haque",
                role: "Senior Customer Service Advisor",
                image: "/uploads/Ash8-image(436x467-crop).png",
                email: "ashraful.haque@vanaways.co.uk",
                phone: "0117 244 7740",
                order: 4
            },
            {
                name: "Beth Jenkins",
                role: "Business Development Team Leader",
                image: "/uploads/Beth%20MTT-image(436x467-crop).png",
                email: "beth.jenkins@vanaways.co.uk",
                phone: "0117 457 8852",
                order: 99
            },
            {
                name: "Charlotte Nicholls",
                role: "Personal Assistant",
                image: "/uploads/Charlotte%20Nichols-image(436x467-crop).png",
                email: "charlotte.nicholls@vanaways.co.uk",
                phone: "0117 457 8654",
                order: 99
            },
            {
                name: "Edward Farrow",
                role: "After Sales Representative",
                image: "/uploads/ED-image(436x467-crop).png",
                email: "edward.farrow@vanaways.co.uk",
                phone: "0117 428 7723",
                order: 99
            },
            {
                name: "Ellie Smith",
                role: "Senior Customer Service Advisor",
                image: "/uploads/ellie-image(436x467-crop).png",
                email: "ellie.smith@vanaways.co.uk",
                phone: "0117 313 7756",
                order: 99
            },
            {
                name: "Holly Toop",
                role: "Customer Service Team Leader",
                image: "/uploads/Holly-image(436x467-crop).png",
                email: "holly.toop@vanaways.co.uk",
                phone: "0117 428 5671",
                order: 2
            },
            {
                name: "Jihad Khan",
                role: "Senior Customer Service Advisor",
                image: "/uploads/JI-image(436x467-crop).png",
                email: "jihad.khan@vanaways.co.uk",
                phone: "0117 457 9763",
                order: 99
            },
            {
                name: "Lillie-Mae Northover",
                role: "Customer Service Advisor",
                image: "/uploads/lillie%20mae%20northover-image(436x467-crop).png",
                email: "lilliemae.northover@vanaways.co.uk",
                phone: "0117 428 7721",
                order: 99
            },
            {
                name: "Reece Chapman",
                role: "Customer Service Advisor",
                image: "/uploads/reece%20-%20Copy-image(436x467-crop).png",
                email: "reece.chapman@vanaways.co.uk",
                phone: "0117 428 5672",
                order: 99
            },
            {
                name: "Stacey Weston",
                role: "After Sales Manager",
                image: "/uploads/Stacey-image(436x467-crop).png",
                email: "stacey.weston@vanaways.co.uk",
                phone: "0117 205 0352",
                order: 99
            },
            {
                name: "Tyler Flage",
                role: "Customer Service Advisor",
                image: "/uploads/Tyler%20flage-image(436x467-crop).png",
                email: "tyler.flage@vanaways.co.uk",
                phone: "0117 370 6893",
                order: 9
            }
        ]
    },
    {
        department: "Digital & Marketing",
        order: 6,
        members: [
            {
                name: "Emily Read",
                role: "Social Media Executive",
                image: "/uploads/EM-image(436x467-crop).png",
                email: "emily.read@vanaways.co.uk",
                phone: "0117 313 4925",
                order: 99
            },
            {
                name: "Hannah Hill",
                role: "Digital Marketing Executive",
                image: "/uploads/HAN-image(436x467-crop).png",
                email: "hannah.hill@vanaways.co.uk",
                phone: "0117 370 6700",
                order: 99
            },
            {
                name: "James Havill",
                role: "Video and Production Executive",
                image: "/uploads/James%20Havill-image(436x467-crop).png",
                email: "james.havill@vanaways.co.uk",
                phone: "0117 428 7721",
                order: 6
            },
            {
                name: "Lewis Wheatcroft",
                role: "Marketing Manager",
                image: "/uploads/Lewis%20Wheatcroft-image(436x467-crop).png",
                email: "lewis.wheatcroft@vanaways.co.uk",
                phone: "0117 313 7132",
                order: 2
            }
        ]
    },
    {
        department: "IT",
        order: 5,
        members: [
            {
                name: "Gio Posa",
                role: "Junior Software Engineer",
                image: "/uploads/Gio-image(436x467-crop).png",
                email: "gio.posa@vanaways.co.uk",
                phone: "0117 428 7721",
                order: 99
            },
            {
                name: "Jed Williams",
                role: "IT Manager",
                image: "/uploads/Jed3-image(436x467-crop).png",
                email: "jed.williams@vanaways.co.uk",
                phone: "0117 428 7721",
                order: 1
            },
            {
                name: "Josh Brimble",
                role: "IT Support Executive",
                image: "/uploads/Josh-image(436x467-crop).png",
                email: "josh.brimble@vanaways.co.uk",
                phone: "0117 428 7721",
                order: 99
            }
        ]
    },
    {
        department: "Management",
        order: 7,
        members: [
            {
                name: "Adam Carter",
                role: "Director",
                image: "/uploads/TEST%201-image(436x467-crop).png",
                phone: "0117 428 7721",
                linkedin: "https://www.linkedin.com/in/adam-carter-27737325/",
                order: 2
            },
            {
                name: "Cedric Ratnasingham",
                role: "General Sales Manager",
                image: "/uploads/cedric2-image(436x467-crop).png",
                email: "cedric.ratnasingham@vanaways.co.uk",
                phone: "0117 428 7721",
                linkedin: "https://www.linkedin.com/in/cedric-ratnasingham-aabb00ab/",
                order: 3
            },
            {
                name: "Chris Jakeways",
                role: "Director",
                image: "/uploads/Chris%20Jakeways4-image(436x467-crop).png",
                phone: "0117 428 7721",
                linkedin: "https://www.linkedin.com/in/chris-jakeways-a4b80115/",
                order: 1
            },
            {
                name: "David Burrell",
                role: "Building Manager",
                image: "/uploads/david%20b-image(436x467-crop).png",
                email: "david.burrell@vanaways.co.uk",
                phone: "0117 428 7721",
                order: 8
            },
            {
                name: "Kevin Baber",
                role: "Business Manager",
                image: "/uploads/KEVIN-image(436x467-crop).png",
                phone: "0117 428 7721",
                order: 4
            }
        ]
    }
];

export const TeamSections = () => {
    return (
        <div className="flexible-content about-page" id="main">
            <div className="ctr-double">
                <div className="flexible-content-inner">
                    {teamData.sort((a, b) => (a.order || 0) - (b.order || 0)).map((dept, index) => (
                        <section key={index} className="team-strip spacing-tall">
                            <div className="team-strip-content">
                                <div className="ctr">
                                    <div className="team-strip-intro">
                                        <h2 className="h1">{dept.department}</h2>
                                    </div>
                                    <div className="team-grid">
                                        {dept.members.map((member, mIndex) => (
                                            <TeamMemberCard key={mIndex} {...member} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    )
}
