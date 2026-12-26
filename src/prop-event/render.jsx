import React from 'react'

function Render({id,firstname,lastname}) {
  return (
    <div>
        <h1>{id}{firstname}{lastname}</h1>
    </div>
  )
}

export default Render