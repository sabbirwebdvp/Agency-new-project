import React from 'react'

const FooterList = ({text,className}) => {
  return (
    <li className={`text-base text-[#7B7B7B] font-normal font-["Inter"] ${className}`}>{ text}</li>
  )
}

export default FooterList