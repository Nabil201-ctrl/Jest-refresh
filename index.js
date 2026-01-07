const { default: axios } = require("axios");
const dotenv = require("dotenv");
dotenv.config();

function sum (a, b) {
    return a + b
}

function compileAndroidCode() {
  throw new Error('you are using the wrong JDK!');
}




const API_KEY = process.env.CAT_API_KEY;

async function fetchData(){
    try {
            const response = await axios.get(`https://api.thecatapi.com/v1/images/search?limit=1&breed_ids=beng&api_key=${API_KEY}`);
            //console.log(response.data)
        } catch (error) {
            console.log(error.message);
        }
}

fetchData()
module.exports ={
    sum,
    compileAndroidCode,
    fetchData
};

