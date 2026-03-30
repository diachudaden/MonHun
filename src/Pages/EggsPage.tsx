import { eggs } from "../data/Eggs"
import EggItem from "../Items/EggItem"

function Eggs() {
    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Eggs Section</h2>
            <p>Hatch and collect amazing eggs.</p>
            <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '10px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                marginTop: '2rem'
            }}>
                <p>Egg collection details will go here...</p>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {eggs.map((e) => (
                        <div className="col" key={e.id}>
                            <EggItem egg={e} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Eggs