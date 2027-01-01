import { PersonCard } from "@/components/person-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export default function TeamCard({ team }) {
  return (
    <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {team.map((member) => (
        <StaggerItem key={member.id}>
          <PersonCard
            name={member.name}
            role={member.role}
            note={member.year ? `Semester ${member.year.replace("S", "")}` : undefined}
            image={member.image}
            links={member}
          />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
