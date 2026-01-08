import React from 'react'
import Image from '../componants/Image'
const Workcard = ({ image, tittle,text}) => {
  return (
    <div className='w-[424px] pt-[40px] rounded-[20px] hover:shadow-xl duration-300 '>

        <Image className="" src={image}/>
            <div className='py-[30] p-[40px]'>
                <h3 className='text-[20px] text-[#151515] font-bold font-["Inter"] text-center'>{tittle}</h3>
        <p className=' text-base text-[#737373] font-normal font-["Inter"] text-center leading-[26px] pt-[10px] '>{text}</p>

            </div>
    </div>
  )
}

export default Workcard