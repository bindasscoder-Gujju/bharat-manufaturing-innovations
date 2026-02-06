import React from 'react'

const ProductHero = (props) => {
  return (
    <div className="prdhero-wrapper" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)),url(${props.bgImage})`
      }}>
      <div className="prdhero container">
        <div className="prdhero-data">
          <h2>{props.title}</h2>
          <p className="disc-1">{props.disc1}</p>
          <p className="disc-2">{props.disc2}</p>
          <button className='btn'>{props.btnText}</button>
        </div>
      </div>
    </div>
  )
}

export default ProductHero
