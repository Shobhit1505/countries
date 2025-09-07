import {useState } from "react";
import SearchBar from "./SearchBar";
import SelectMenu from "./SelectMenu";
import CountriesList from "./CountriesList";
import { ThemeContext } from "../contexts/themeContext";
import { useTheme } from "../hooks/useTheme";
// import { useWindowSize } from "../utility";


export default function Home() {

  const [query, setQuery] = useState("");
  const [isDark] = useTheme(ThemeContext);
  // const windowSize = useWindowSize();


  return (
    <main className={`${isDark ? "dark" : ""}`}>
      <div className="search-filter-container">
        <SearchBar setQuery={setQuery} /> 
        <SelectMenu setQuery ={setQuery}/>
      </div>
      {/* <h1 style={{ textAlign: "center" }}>
        {windowSize.width} X {windowSize.height}
      </h1> */}
      <CountriesList query={query} />{" "}
    </main>
  );
}
