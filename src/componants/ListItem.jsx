import React from 'react'

const ListItem = ({text,className}) => {
  return (
    <li className={`text-lg font-normal text-[#737373] font-["Inter", sans-serif;]
       hover:text-[#6A4DF4] hover:font-bold duration-300 cursor-pointer ${className}`}>{text}</li>
  )
}

export default ListItem