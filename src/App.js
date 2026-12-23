import { useEffect, useState } from "react";
import CountryCard from "./components/CountryCard";
import "./App.css";

const API_URL = "https://xcountries-backend.labs.crio.do/all";

function App() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(API_URL);
        // fetch only rejects on network failures, so check the HTTP status too
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };

    fetchCountries();
  }, []);

  return (
    <div className="countries">
      {countries.map((country, index) => (
        <CountryCard
          key={`${country.name}-${index}`}
          name={country.name}
          flag={country.flag}
        />
      ))}
    </div>
  );
}

export default App;
