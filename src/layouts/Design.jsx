import React from 'react'
import Container from '../componants/Container'
import Flex from '../componants/Flex'
import Button from '../componants/Button'

const Design = () => {
  return (
    <section className='bg-[#F3F3F3] py-[150px]'>
        
        <Container>
         <Flex className="items-center">
        <div className='w-1/2 ' >
        <h2 className='w-[440px] text-[45px] text-[#151515] font-bold font-["Inter"]'>We Do design, Code & Development</h2>
        <p className='w-[514px] pt-5 pb-3 text-base text-[#737373] font-normal font-["Inter"]  leading-[26px]'>I had a good experience while using this app, 
            what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
        <p className='w-[514px] text-base text-[#737373] font-normal font-["Inter"] leading-[26px]'>There are many variations of passages of Lorem Ipsum available,
             but themajority  have suffered alteration in some form.</p>
        </div>
        <div className='w-1/2'>
        <div className='w-[536px] py-[60px] px-[42px] rounded-[20px] hover:shadow-2xl bg-white duration-300'>
            <h3 className='text-[30px] text-[#151515] font-bold font-["Inter" text-center mx-auto]'>Get a free quote now</h3>
           <label className='text-base text-[#151515] font-bold font-["Inter"]' htmlFor="name">Name
            <input id='name' className="w-full border border-[#D0D0D0] rounded-md py-4 px-6 mt-2.5 mb-5 text-base" type="text" placeholder='Enter your name' />
           </label>
           <label className='text-base text-[#151515] font-bold font-["Inter"]' htmlFor="email">Email
            <input id='email' className="w-full border border-[#D0D0D0] rounded-md py-4 px-6 mt-2.5 mb-5 text-base" type="text" placeholder='Enter your email' />
           </label>
           <label className='text-base text-[#151515] font-bold font-["Inter"]' htmlFor="phone">Phone
            <input id='phone' className="w-full border border-[#D0D0D0] rounded-md py-4 px-6 mt-2.5 mb-5 text-base" type="text" placeholder='Enter your phone number' />
           </label>
           <Button className="w-full mt-[29px]" text="Get Pricing Now"/>
            
        
            




        </div>


        
        
        
        
        </div>
         </Flex>
        </Container>

    </section>
  )
}

export default Design