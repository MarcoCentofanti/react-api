import { useEffect, useState } from 'react'
import axios from "axios"
import './App.css'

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
      <div>
        <h1>Attrici</h1>
        <div className='col-12 d-flex flex-wrap'>
          {actresses.map(element => (
            <div key={element.id} className='actressCard mb-3 d-flex'>
              <div className='img-box col-4 me-2'>
                {/* <span className='no-image '>?</span> */}
                <img className='actress_image' src={element.image} alt="" />
              </div>
            <div>
              <h4 className='mt-2'>{element.name}</h4>
              <p>{element.biography}</p>
              <p>🗓️ {element.birth_year}</p>
              <p>🌎 {element.nationality}</p>
            </div>
            </div>
    ))}
        </div>
      </div>
      <div>
        <h1>Attrici</h1>
        <div className='col-12 d-flex flex-wrap'>
          {actresses.map(element => (
            <div key={element.id} className='actressCard mb-3 d-flex'>
              <div className='img-box col-4 me-2'>
                {/* <span className='no-image '>?</span> */}
                <img className='actress_image' src={element.image} alt="" />
              </div>
            <div>
              <h4 className='mt-2'>{element.name}</h4>
              <p>{element.biography}</p>
              <p>🗓️ {element.birth_year}</p>
              <p>🌎 {element.nationality}</p>
            </div>
            </div>
    ))}
        </div>
      </div>
    </section>
  )
}

export default App
