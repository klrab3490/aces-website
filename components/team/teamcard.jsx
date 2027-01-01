import { PersonCard } from "@/components/person-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

import satheesh from "@/public/img/faculty/satheesh.jpeg";

const TeamCard = () => {
    const team = [
        {
            id: 1,
            name: "Rahul A B",
            role: "Website",
            image: satheesh,
            facebook: "a",
            instagram: "a",
            twitter: "a",
            github: "a",
            website: "a"
        },{
            id: 2,
            name: "Rahul A B",
            role: "Website",
            image: satheesh,
            facebook: "a",
            instagram: "a",
            twitter: "a",
            github: "a",
            website: "a"
        },{
            id: 3,
            name: "Rahul A B",
            role: "Website",
            image: satheesh,
            facebook: "a",
            instagram: "a",
            twitter: "a",
            github: "a",
            website: "a"
        },{
            id: 4,
            name: "Rahul A B",
            role: "Website",
            image: satheesh,
            facebook: "a",
            instagram: "a",
            twitter: "a",
            github: "a",
            website: "a"
        },{
            id: 5,
            name: "Rahul A B",
            role: "Website",
            image: satheesh,
            facebook: "a",
            instagram: "a",
            twitter: "a",
            github: "a",
            website: "a"
        },
    ];
    
    return (
        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
                <StaggerItem key={member.id}>
                    <PersonCard name={member.name} role={member.role} image={member.image} links={member} />
                </StaggerItem>
            ))}
        </Stagger>
    );
};

export default TeamCard;
