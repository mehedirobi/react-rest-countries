import { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';

const Countries = ({ countriesPromise }) => {
    const [visitedCountries, setVisitedCountries] = useState([]);
    const countriesData = use(countriesPromise);

    if (!Array.isArray(countriesData)) {
        return <p role="alert">Unable to display countries: the API response was not a country list.</p>;
    }

    const handleVisitedCountries = (countryCode) => {
        setVisitedCountries((currentVisitedCountries) =>
            currentVisitedCountries.includes(countryCode)
                ? currentVisitedCountries.filter((code) => code !== countryCode)
                : [...currentVisitedCountries, countryCode]
        );
    };

    return (
        <div>
            <h1>Total country visited: {visitedCountries.length}</h1>
            <div id="countries">
                {countriesData.map((country) => {
                    const countryCode = country.cca3.cca3;

                    return (
                        <Country
                            key={countryCode}
                            country={country}
                            visited={visitedCountries.includes(countryCode)}
                            onToggleVisited={() => handleVisitedCountries(countryCode)}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default Countries;