import './Header.css'

interface HeaderProps {
    selected: 'Monsters' | 'Eggs' | 'Locations'
    onSelect: (item: 'Monsters' | 'Eggs' | 'Locations') => void
}

function Header({ selected, onSelect }: HeaderProps) {
    return (
        <header>
            <button
                className={selected === 'Monsters' ? 'active' : ''}
                onClick={() => onSelect('Monsters')
                }
            >
                Monster
            </button>
            <button
                className={selected === 'Eggs' ? 'active' : ''}
                onClick={() => onSelect('Eggs')}
            >
                Eggs
            </button>
            <button
                className={selected === 'Locations' ? 'active' : ''}
                onClick={() => onSelect('Locations')}
            >
                Location
            </button>
        </header>
    )
}

export default Header