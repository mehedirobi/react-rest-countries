import './Country.css';

const Country = ({ country, visited, onToggleVisited }) => {
  return (
    <div className={`country ${visited ? 'country-visited' : ''}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt || `Flag of ${country.name.common}`} />
      <h2>Name: {country.name.common}</h2>
      <h2>Capital: {country.capital.capital}</h2>
      <h2>Area: {country.area.area} SQ km</h2>
      <h2>Population: {country.population.population} M</h2>
      <button onClick={onToggleVisited} aria-pressed={visited}>
        {visited ? 'Visited' : 'Mark as Visited'}
      </button>
    </div>
  );
};

export default Country;