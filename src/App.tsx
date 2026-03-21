import { useState } from 'react'
import Header from './components/Header'
import Monster from './Pages/MonstersPage'
import Eggs from './Pages/EggsPage'
import Location from './Pages/LocationsPage'
import './App.css'

function App() {
  const [selected, setSelected] = useState<'Monsters' | 'Eggs' | 'Locations'>('Monsters')

  const renderContent = () => {
    switch (selected) {
      case 'Monsters':
        return <Monster />
      case 'Eggs':
        return <Eggs />
      case 'Locations':
        return <Location />
    }
  }

  return (
    <div className="app">
      <Header selected={selected} onSelect={setSelected} />
      <main>
        {renderContent()}
      </main>
    </div>
  )
}

export default App