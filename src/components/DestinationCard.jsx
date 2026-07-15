function DestinationCard({ destination, onToggleAvailability }) {
  const { name, country, bestTimeToVisit, budget, rating, image, available } = destination;

  return (
    <div className="destination-card">
      <div className="card-image">
        <img src={image} alt={name} />
      </div>
      <div className="card-content">
        <h2>{name}</h2>
        <p className="country">{country}</p>
        <p><strong>Best Time:</strong> {bestTimeToVisit}</p>
        <p><strong>Budget:</strong> {budget}</p>
        <p><strong>Rating:</strong> {rating} / 5</p>
        <span className={`status ${available ? "available" : "not-available"}`}>
          {available ? "Available" : "Not Available"}
        </span>
        <button
          className="toggle-btn"
          onClick={() => onToggleAvailability(destination.id)}
        >
          Toggle Availability
        </button>
      </div>
    </div>
  );
}

export default DestinationCard;
