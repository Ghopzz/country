import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Countries() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags,cca3")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        if (Array.isArray(data)) {
          setCountries(
            data.sort((a, b) =>
              a.name.common.localeCompare(b.name.common)
            )
          );
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const filteredCountries = selectedCountry
    ? countries.filter(
        (country) => country.name.common === selectedCountry
      )
    : countries;

  return (
    <div className="container">
      <h1>🌍 Explore Countries</h1>

      <select
        value={selectedCountry}
        onChange={(e) => setSelectedCountry(e.target.value)}
      >
        <option value="">Select Country</option>

        {countries.map((country) => (
          <option
            key={country.cca3}
            value={country.name.common}
          >
            {country.name.common}
          </option>
        ))}
      </select>

      <h3>Total Countries: {filteredCountries.length}</h3>

      <div className="country-grid">
        {filteredCountries.map((country) => (
          <div className="card" key={country.cca3}>
            <Link to={`/country/${country.cca3}`}>
              <img
                src={country.flags?.png}
                alt={country.name.common}
              />

              <h3>{country.name.common}</h3>
            </Link>

            <p>Capital: {country.capital?.[0] || "N/A"}</p>
            <p>Population: {country.population?.toLocaleString()}</p>
            <p>Continent: {country.region}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Countries;