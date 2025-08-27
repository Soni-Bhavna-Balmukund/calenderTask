import './App.css'
import Calender from './Component/Calender'
import { CalenderProvider } from './Context/ClanderContext'

function App() {


  return (
    <>
    <CalenderProvider>
      <Calender/>
      </CalenderProvider>
    </>
  )
}

export default App
