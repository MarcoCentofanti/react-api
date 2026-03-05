export default function Card({data, children}) {

  return (
        <div className="">
        {children}
        <div className='col-12 d-flex flex-wrap '>
          {data.map(element => (
            <div key={element.id} className='actressCard mb-3 d-flex totalCard'>
              <div className='img-box col-4 me-2'>
               {/* <span className='no-image '>?</span>  */}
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
)}