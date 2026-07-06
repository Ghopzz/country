import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function CountryDetails() {
  const { code } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCountry(data[0]);
        }
      })
      .catch((err) => console.log(err));
  }, [code]);

  if (!country) {
    return (
      <div className="container">
        <h2>Loading Country Details...</h2>
      </div>
    );
  }

  return (
    <div className="details">

      <button
        className="back-btn"
        onClick={() => navigate("/countries")}
      >
        ← Back to Countries
      </button>

      <img
        src={country.flags?.png}
        alt={country.name?.common}
      />

      <h1>{country.name?.common}</h1>

      <p>
        <strong>Official Name:</strong>{" "}
        {country.name?.official}
      </p>

      <p>
        <strong>Capital:</strong>{" "}
        {country.capital?.[0] || "N/A"}
      </p>

      <p>
        <strong>Population:</strong>{" "}
        {country.population?.toLocaleString()}
      </p>

      <p>
        <strong>Region:</strong>{" "}
        {country.region}
      </p>

      <p>
        <strong>Sub Region:</strong>{" "}
        {country.subregion}
      </p>

      <p>
        <strong>Country Code:</strong>{" "}
        {country.cca2}
      </p>

      <p>
        <strong>Area:</strong>{" "}
        {country.area?.toLocaleString()} km²
      </p>

      <p>
        <strong>Time Zones:</strong>{" "}
        {country.timezones?.join(", ")}
      </p>

      <p>
        <strong>Languages:</strong>{" "}
        {country.languages
          ? Object.values(country.languages).join(", ")
          : "N/A"}
      </p>

      <p>
        <strong>Currencies:</strong>{" "}
        {country.currencies
          ? Object.values(country.currencies)
              .map((currency) => currency.name)
              .join(", ")
          : "N/A"}
      </p>

      <p>
        <strong>Continents:</strong>{" "}
        {country.continents?.join(", ")}
      </p>

      <a
        href={country.maps?.googleMaps}
        target="_blank"
        rel="noreferrer"
        className="map-btn"
      >
        View on Google Maps
      </a>

    </div>
  );
}

export default CountryDetails;