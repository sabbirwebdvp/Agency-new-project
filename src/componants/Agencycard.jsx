import React from 'react'
import Image from '../componants/Image'

const Agencycard = ({image,tittle,text,className}) => {
  return (
    <div className={`w-[344px] ${className}`}>

        <Image className="" src={image}/>
            <h3 className='text-[25px] text-[#151515] font-bold font-["Inter"] pt-[20px] pb-[10px]'>{tittle}</h3>
        <p className='text-base text-[#737373] font-normal font-["Inter"] leading-[26px]'>{text}</p>



    </div>
  )
}

export default Agencycard