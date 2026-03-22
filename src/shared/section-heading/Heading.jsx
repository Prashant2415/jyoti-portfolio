import React from 'react'
import "../../shared/shared.css";
const Heading = ({ title }) => {
  return (
    <div className='heading'>
      <h2 className='title'>{title}</h2>
    </div>
  )
}

export default Heading
