import type { Monster } from "../types/Monster";
import './MonsterItem.css'

// định nghĩa props
interface MonsterItemProps {
    monster: Monster;
}

function MonsterItem({ monster }: MonsterItemProps) {
    return (
        <div style={{
            border: "1px solid gray",
            borderRadius: "10px",
            padding: "10px",
            marginBottom: "10px"
        }}>
            <div className="monster-card">  
            <img src={monster.image} alt={monster.name} style={{ width: '100px', height: '100px' }} />
            <h3>{monster.name}</h3>
            <p>Size: {monster.size}</p>
            <p>Habitats: {monster.habitats}</p> 
            <p>Weaknesses: {monster.weaknesses}</p>
            <p>Resistances: {monster.resistances}</p>
            <p>Type: {monster.type}</p>
            <p>Element: {monster.element}</p>
            <p>Threat Level: {monster.threat_level}</p>
            </div>
        </div>
    );
}

export default MonsterItem;