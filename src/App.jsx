import { useEffect, useState } from 'react'
import axios from "axios"
import './App.css'

import Card from './assets/components/Card'

function App() {
  const [actresses, setactresses] = useState([])

  function fetchData () {
    axios.get("https://lanciweb.github.io/demo/api/actresses/")
    .then(res => {
      setactresses(res.data)
      console.log(res.data)})
    .catch(err => {console.log(err)})
  }
  
  useEffect(() => {fetchData()
  },[])

  return (
    <section className='container d-flex'>
      <Card data={actresses}>
        <h1>Attrici</h1>
      </Card>

    </section>
  )
}

export default App
