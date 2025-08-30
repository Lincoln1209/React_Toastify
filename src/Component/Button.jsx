import React from 'react'

const Button = ({children, className}) => {
  return (
    <div>
        <button className={`text-white bg-blue-700 py-4 ${className}`}>
            {children}
        </button>
    </div>
  )
}

export default Button