import React from 'react'

const Greetings = ({pageTitle, greet, name, to}) => {
  return (
    <div>
      <h1>Welcome to {pageTitle} Page!</h1>
      
      <h2>{greet}</h2>
      <h4>Greetings from: {name}</h4>
      <h4>To: {to}</h4>
      
    </div>
  )
}

export default Greetings
