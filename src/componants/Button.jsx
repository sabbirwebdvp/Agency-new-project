import React from 'react'

const Button = ({text,className}) => {
  return (
    <div>
      <button className= {`bg-[#6A4DF4] py-[15px] px-[42px]
      font-["Inter"] rounded-[10px] border-2 border-transparent hover:bg-red-200 
      hover:font-bold hover:text-[#6A4DF4] hover:border-[#6A4DF4] ${className}`}>{text}</button>
    </div>
  )
}

export default Button