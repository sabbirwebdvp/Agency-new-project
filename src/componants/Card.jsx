import React from 'react'
import Image from '../componants/Image'


const Card = ({image, tittle, text}) => {
  return (
    <div className='w-[424px] p-12 rounded-[20px] hover:shadow-xl duration-300 '>

        <Image className='mx-auto' src={image}/>
            <h3 className='text-2xl text-[#151515] font-bold font-["Inter"] text-center pt-10 pb-5'>{tittle}</h3>
        <p className='text-base text-[#737373] font-normal font-["Inter"] text-center leading-[26px]'>{text}</p>



    </div>
  )
}

export default Card