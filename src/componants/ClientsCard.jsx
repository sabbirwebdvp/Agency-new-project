import React from 'react'
import Image from '../componants/Image'
import Ellipse from '../assets/ellipse 32.png'
import Group from '../assets/group 12.png'
import Victor from '../assets/vector 1.png'

const ClientsCard = ({className}) => {
  return (
<section className='flex justify-between '>
    <div className={`w-[424px] py-[58px] px-[54px] rounded-[20px] hover:shadow-xl duration-300 ${className}`}>

        <Image className='' src={Victor}/>
        <p className='w-[307px]  pt-5 pb-5 text-base text-[#737373] font-normal font-["Inter"] leading-[26px]'>I had a good experience while using this app,
             what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
        <Image src={Group}/>
        <div className='flex pt-8'>
             <Image src={Ellipse}/>
            <div className='pl-5'>
            <h3 className='text-xl text-[#232323] font-semibold font-["Inter"]'>Awlad Hossain</h3>
            <p className='text-base text-[#737373] font-normal font-["Inter"]'>UX Researcher</p>
            </div>
        </div>
    </div>
    <div className={`w-[424px] py-[58px] px-[54px]  rounded-[20px] hover:shadow-xl duration-300 ${className}`}>

        <Image className='' src={Victor}/>
        <p className='w-[307px]  pt-5 pb-5 text-base text-[#737373] font-normal font-["Inter"] leading-[26px]'>I had a good experience while using this app,
             what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
        <Image src={Group}/>
        <div className='flex pt-8'>
             <Image src={Ellipse}/>
            <div className='pl-5'>
            <h3 className='text-xl text-[#232323] font-semibold font-["Inter"]'>Awlad Hossain</h3>
            <p className='text-base text-[#737373] font-normal font-["Inter"]'>UX Researcher</p>
            </div>
        </div>
    </div>
    <div className={`w-[424px] py-[58px] px-[54px] rounded-[20px] hover:shadow-xl duration-300 ${className}`}>

        <Image className='' src={Victor}/>
        <p className='w-[307px]  pt-5 pb-5 text-base text-[#737373] font-normal font-["Inter"] leading-[26px]'>I had a good experience while using this app,
             what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
        <Image src={Group}/>
        <div className='flex pt-8'>
             <Image src={Ellipse}/>
            <div className='pl-5'>
            <h3 className='text-xl text-[#232323] font-semibold font-["Inter"]'>Awlad Hossain</h3>
            <p className='text-base text-[#737373] font-normal font-["Inter"]'>UX Researcher</p>
            </div>
        </div>
    </div>
</section>




    
  )
}

export default ClientsCard