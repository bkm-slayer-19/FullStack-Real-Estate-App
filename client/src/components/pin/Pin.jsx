import { Marker, Popup } from "react-leaflet";
import "./pin.scss";
import { Link } from "react-router-dom";

function Pin({ item }) {
  const parseCoordinate = (coord) => {
    if (typeof coord === 'string') {
      return parseFloat(coord.replace(/[°NSEW\s]/g, ''));
    }
    return parseFloat(coord) || 0;
  };

  return (
    <Marker position={[parseCoordinate(item.latitude), parseCoordinate(item.longitude)]}>
      <Popup>
        <div className="popupContainer">
          <img src={item.images[0]} alt="" />
          <div className="textContainer">
            <Link to={`/${item.id}`}>{item.title}</Link>
            <span>{item.bedroom} bedroom</span>
            <b>$ {item.price}</b>
          </div>
        </div>
      </Popup>
    </Marker>
  );
}

export default Pin;
