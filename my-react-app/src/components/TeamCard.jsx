const TeamCard = ({ name, role, email, image }) => {
  return (

    <div className="bg-white shadow-md rounded-lg p-4 w-64">
    <img
    src={image}
     alt={name}
     className="w-24 h-24 rounded-full mx-auto mb-4"
    />
      <h2 className="text-xl font-semibold">{name}</h2>
      <p className="text-gray-600">{role}</p>
      <p className="text-sm text-blue-500">{email}</p>
  

    </div>
  );
};

export default TeamCard;
