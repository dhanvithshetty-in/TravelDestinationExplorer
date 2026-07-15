import DestinationCard from "./DestinationCard";

function DestinationList({ destinations, onToggleAvailability }) {
  return (
    <div className="destination-list">
      {destinations.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          onToggleAvailability={onToggleAvailability}
        />
      ))}
    </div>
  );
}

export default DestinationList;
