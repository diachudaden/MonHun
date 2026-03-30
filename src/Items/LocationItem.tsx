import type { Location } from '../types/Location'
import './LocationItem.css'

interface LocationItemProps {
    location: Location
}

function LocationItem({ location }: LocationItemProps) {
    return (
        <div style={{
            border: "1px solid gray",
            borderRadius: "10px",
            padding: "10px",
            marginBottom: "10px"
        }}>
        <div className="location-card">
            <img src={location.image} alt={location.name} style={{ width: '100px', height: '100px' }} />
            <h3>{location.name}</h3>
            <p>Name: {location.name}</p>
        </div>
        </div>
    )
}
export default LocationItem