
import { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';

const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise);

    const [visitedCountries, setVisitedCountries] = useState(() => new Set());

    // Validate API response
    if (!Array.isArray(countriesData)) {
        return (
            <p role="alert">
                Unable to display countries. Invalid API response.
            </p>
        );
    }

    // Toggle visited country
    const handleVisitedCountries = (countryCode) => {
        setVisitedCountries((previousCountries) => {
            const updatedCountries = new Set(previousCountries);

            if (updatedCountries.has(countryCode)) {
                updatedCountries.delete(countryCode);
            } else {
                updatedCountries.add(countryCode);
            }

            return updatedCountries;
        });
    };

    // Handle empty response
    if (countriesData.length === 0) {
        return <p>No countries found.</p>;
    }

    return (
        <section>
            <h1>Total Visited Countries: {visitedCountries.size}</h1>

            <div id="countries">
                {countriesData.map((country) => {
                    const countryCode = country?.cca3;

                    // Skip invalid country data
                    if (!countryCode) return null;

                    return (
                        <Country
                            key={countryCode}
                            country={country}
                            visited={visitedCountries.has(countryCode)}
                            onToggleVisited={() =>
                                handleVisitedCountries(countryCode)
                            }
                        />
                    );
                })}
            </div>
        </section>
    );
};

export default Countries;
