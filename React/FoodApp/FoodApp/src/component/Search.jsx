import React, { useEffect, useState } from "react";
const URL = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = "d012e993a007444f9f93c62cf9b55844";
 function Search() {
  const [query, setquery] = useState("pizza");
  useEffect(() => {
   async function fetchfood() {
   const respons=  await fetch('${URL}?query=${query}&apiKey=${API_KEY}')
   const data= await respons.json();
   console.log(data)
    }fetchfood()
  }, [query]);

  return (
    <div>
      <input
        type="text"
        value={query}
        placeholder="Search..."
        onChange={(e) => setquery(e.target.value)}
      />
      <h1>give me the text</h1>
    </div>
  );
}

export default Search;
