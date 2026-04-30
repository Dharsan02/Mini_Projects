let date=new Date().toString()
console.log(date);

function weather() {
let container=document.querySelector('.container')
container.classList.toggle('is-flipped')
 let input=document.getElementById('input').value
container.innerHTML=''
 let weather_api = fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input}&units=metric&dt={timestamp}&appid=b726701ec65a9c4f6fb68a45b7adfc71`)
 .then(data=>data.json()).then(data=>{
  container.innerHTML=''
  let temp=data.main.temp
   let desc=data.weather[0].description
   let wind=data.wind.speed
   let humidity=data.main.humidity
   let wrapper=document.createElement('div')
   wrapper.classList.add('wrapper') 
   wrapper.style.transform='scaleX(-1)'
   let city=document.createElement('h1')
   city.id='city1'
   city.textContent=input
   let img=document.createElement('img')
   let icon = data.weather[0].icon
   img.src = `https://openweathermap.org/img/wn/${icon}@2x.png`
   img.id='icon'
   let desp1=document.createElement('h1')
   desp1.id='desc'
   desp1.textContent=`${desc}`
   let temp1=document.createElement('h1')
   temp1.id='temp'
   temp1.textContent=`${temp}°C`
   let wind_speed=document.createElement('h1')
   wind_speed.id='wind'
   wind_speed.textContent=`Wind:${wind}/ms`
   let hum=document.createElement('h1')
   hum.id='hum'
   hum.textContent=`Humidity:${humidity}%`
   wrapper.appendChild(city)
   wrapper.appendChild(img)
   wrapper.appendChild(desp1)
   wrapper.appendChild(temp1)
   wrapper.appendChild(wind_speed)
   wrapper.appendChild(hum)
   container.appendChild(wrapper)
 })
 .catch(err=>console.log(err))}


