import './App.css'
import ItemCount from './components/itemcount.jsx'
import ItemListContainer from './components/itemlistcontainer.jsx'
import NavBar from './components/navbar.jsx'
import Button from './examples/button.jsx'
import button from './examples/button.jsx'

function App() {
  const saludar =()=>{
    alert("Hola")
  }
  const despedir =()=>{
    alert("Chau chau")
  }


  return (
    <>
    <NavBar />
    <ItemListContainer mensaje="Bienvenido a Nami Sushi" />
    </>
  )
}

export default App
