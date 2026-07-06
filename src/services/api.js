import axios from "axios";

const API =
"https://restcountries.com/v3.1";

export const getCountries = async () => {

return await axios.get(

`${API}/all?fields=name,flags,capital,region,population,cca2,cca3,area,timezones,subregion`

);

};

export const getCountry = async (name) => {

return await axios.get(

`${API}/name/${encodeURIComponent(name)}?fullText=true`

);

};