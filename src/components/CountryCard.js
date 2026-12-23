function CountryCard({ name, flag }) {
  return (
    <div className="country-card">
      <img src={flag} alt={`Flag of ${name}`} />
      <h2>{name}</h2>
    </div>
  );
}

export default CountryCard;
