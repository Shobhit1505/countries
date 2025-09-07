import { useState } from "react";
import CountryCard from "./CountryCard";
import React, { useEffect } from "react";
import CountriesListShimmer from "./CountriesListShimmer";

export default function CountriesList({ query }) {
  const [CountriesData, setCountriesData] = useState([]);

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital"
    )
      .then((res) => res.json())
      .then((data) => { 
        setCountriesData(data);
      });
  }, []);

  if(CountriesData.length === 0){
    return <CountriesListShimmer/>
  }
  return (
    <>
      
      <div className="countries-container">
        {CountriesData
        .filter((country) =>
          country.name.common.toLowerCase().includes(query) ||country.region.toLowerCase().includes(query)
        )
        .map((country) => {
          return (
            <CountryCard
              key={country.name.common}
              name={country.name.common}
              flag={country.flags.svg}
              population={country.population.toLocaleString("en-In")}
              region={country.region}
              capital={country.capital?.[0]}
              data = {country}
            />
          );
        })}
      </div>
    </>
  );
}
