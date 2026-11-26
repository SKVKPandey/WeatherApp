// Your own key from rapidapi.com (API Ninjas weather). Never commit a real key.
const RAPIDAPI_KEY = 'YOUR_RAPIDAPI_KEY';

const options = {
	method: 'GET',
	headers: {
		'X-RapidAPI-Key': RAPIDAPI_KEY,
		'X-RapidAPI-Host': 'weather-by-api-ninjas.p.rapidapi.com'
	}
};

fetch('https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city=Seattle', options)
	.then(response => response.json())
	.then(response => console.log(response))
	.catch(err => console.error(err));
