import TeamCard from "./components/TeamCard";
import teamMembers from "./data/teamMembers";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        Our Team
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">
        {teamMembers.map(member => (
          <TeamCard
            key={member.id}
            name={member.name}
            role={member.role}
            email={member.email}
            image={member.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
