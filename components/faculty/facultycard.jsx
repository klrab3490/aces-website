import { PersonCard } from "@/components/person-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export default function FacultyCard({ faculty }) {
  return (
    <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.03}>
      {faculty.map((person) => (
        <StaggerItem key={person.id}>
          <PersonCard
            name={person.name}
            role={person.position}
            note={person.doing}
            image={person.img || null}
            links={person}
          />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
