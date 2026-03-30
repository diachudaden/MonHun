import { monsters } from "../data/Monsters";
import MonsterItem from "../Items/MonsterItem";

function Monsters() {
    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Monster Section</h2>
            <p>Discover powerful monsters and their abilities.</p>

            <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '10px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                marginTop: '2rem'
            }}>
                <p>Monster details will go here...</p>

                {/* 🔥 Bootstrap Grid */}
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {monsters.map((m) => (
                        <div className="col" key={m.id}>
                            <MonsterItem monster={m} />
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Monsters;