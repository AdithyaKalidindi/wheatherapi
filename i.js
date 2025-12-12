 function getvalue(){
let input =document.getElementById("main")
let res=input.value
getdata(res)
}
async function getdata(data){
const url = https://open-weather13.p.rapidapi.com/city?city=${data}&lang=EN;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '1f76f77c99msh209af6445e38f2fp1cd0f1jsnf242698825d0',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
    if(!response.ok){
        throw new Error("something went wrrong")
    }
	const result = await response.json();
	// console.log(result);
    gettemp(result)

} catch (error) {
	console.error(error);
}
}
function gettemp(data){
    let div=document.createElement("div")
    let res=data.main.temp;
    let res1=data.main.humidity;
    let res2=data.name
div.innerHTML=`
 <h3>CITY: <span style="font-weight: normal;">${res2}</span></h3>
        <h3>Temparature: <span style="font-weight: normal;">${res}</span></h3>
        <h3>Humidity: <span style="font-weight: normal;">${res1}</span></h3>
`
document.body.append(div)
}