import './WeatherForecast.css'



const WeatherGrid = ({data}) => {
return (
   
    <> 
   
  

   {data.map( (element) => {

    return(
  <div className="weather">
 
  <h2>{element.day}</h2>
  <img src= {element.img} alt= {element.imgAlt} />
  <p><span>conditions: </span>{element.conditions}</p>
  <p><span>time: </span>{element.time}</p>
</div>
    )

})}
</>
)

};


export default WeatherGrid
