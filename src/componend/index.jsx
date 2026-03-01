import PropTypes from "prop-types";
import "./card.css"
function Card(props) {
    console.log("PROPS DATA", props)
    return (

       
        <div className="card">
            

            <h1>{props.name}</h1>
            <img class="img" src={props.image} />

            <p id="tag">{props.rating}</p>
            <p id="para">{props.instructions}</p>

            <p id="rating">{props.des}</p>
            

        </div>
        
    )
}
export default Card