import type  { Egg } from '../types/Egg'
import './EggItem.css'

interface EggItemProps {
    egg: Egg
}

function EggItem({ egg }: EggItemProps) {
    return (
        <div style={{
            border: "1px solid gray",
            borderRadius: "10px",
            padding: "10px",
            marginBottom: "10px"
        }}>
        <div className="egg-card">
            <img src={egg.image} alt={egg.name} style={{ width: '100px', height: '100px' }} />
            <h3>{egg.name}</h3>
            <p>Monster: {egg.monsterId}</p>
            <p>Rarity: {egg.rarity}</p>
        </div>
        </div>
    )
}
export default EggItem