import React from 'react'
import Group from '../assets/Group 11.png'
import Groupone from '../assets/Group 12.png'
import Image from '../componants/Image'
import Flex from '../componants/Flex'

const SuccessRate = () => {
  return (
    <section>
        <Flex className='justify-between'>
            <div>
            <h2 className='text-[50px] text-[#151515] font-bold font-["Inter"]'>200+</h2>
            <p className='text-[20px] text-[#737373] font-medium font-["Inter"] pt-5 pb-5'>Customer Satisfied </p>
            <Image src={Group}/>

        </div>
        <div>
            <h2 className='text-[50px] text-[#151515] font-bold font-["Inter"]'>4.5</h2>
            <p className='text-[20px] text-[#737373] font-medium font-["Inter"] pt-5 pb-5'>200+ Avg rating</p>
            <Image src={Groupone}/>

        </div>
        <div>
            <h2 className='text-[50px] text-[#151515] font-bold font-["Inter"]'>351+</h2>
            <p className='text-[20px] text-[#737373] font-medium font-["Inter"] pt-5 pb-5'>Project Delivered </p>
            <a className='text-5 text-[#6A4DF4] font-medium font-["Inter"]'>See Works</a>
           

        </div>


        </Flex>

    </section>
  )
}

export default SuccessRate