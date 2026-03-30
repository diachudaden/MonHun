import {locations} from '../data/Locations'
import LocationItem from '../Items/LocationItem'

function Locations() {
    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Location Section</h2>
            <p>Explore different locations and environments.</p>
            <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '10px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                marginTop: '2rem'
            }}>
                <p>Location information will go here...</p>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {locations.map((l) => (
                        <div className="col" key={l.id}>
                            <LocationItem location={l} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Locations