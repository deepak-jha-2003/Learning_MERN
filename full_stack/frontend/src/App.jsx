import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    axios.get('/api/recipes')
      .then(response => {
        setRecipes(response.data)
      })
      .catch(error => {
        console.error('There was an error fetching the recipes!', error)
      })
  }, [recipes])

  return (
    <>
      <h1>DMV CoreTech and Full stack</h1>
      <p>recipes:{recipes.length}</p>

    {
      recipes.map((recipe, index) => (
        <div key={recipe.id || index}>
          <h2>{recipe.title}</h2>
          <p>{recipe.content}</p>
        </div>
      ))
    }

    </>
  )
}

export default App
