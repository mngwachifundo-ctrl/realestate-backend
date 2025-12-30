const API_URL = 'http://localhost:5000/api/properties';

async function loadProperties(){
  const res = await fetch(API_URL);
  const data = await res.json();
  console.log(data);
}

loadProperties();