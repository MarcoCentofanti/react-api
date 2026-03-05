import { useEffect, useState } from 'react'
import axios from "axios"
import './App.css'

import Card from './assets/components/Card'

function App() {
  const [actresses, setactresses] = useState([])
  const [actors, setactors] = useState([])

  function fetchData1 () {
    axios.get("https://lanciweb.github.io/demo/api/actresses/")
    .then(res => {
      setactresses(res.data)
      console.log(res.data)})
    .catch(err => {console.log(err)})
  }
  
  function fetchData2 () {
    axios.get("https://lanciweb.github.io/demo/api/actors/")
    .then(res => {
      setactors(res.data)
      console.log(res.data)})
    .catch(err => {console.log(err)})
  }
  
  useEffect(() => {fetchData1()
  },[])
  useEffect(() => {fetchData2()
  },[])

  return (
    <section className='container d-flex'>
      <Card data={actresses}>
        <h1>Attrici</h1>
      </Card>
      <Card data={actors}>
        <h1>Attori</h1>
      </Card>

    </section>
  )
}

export default App
