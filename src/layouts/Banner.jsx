import React from 'react'
import Container from '../componants/Container'
import Flex from '../componants/Flex'
import Button from '../componants/Button'
import Imagepart from '../assets/banner.png'
import Image from '../componants/Image'

const Banner = () => {
  return (
    <section className='pt-20'>
        <Container>
            <Flex className='items-center'>
            <div className='w-1/2'>
            <h1 className='text-[75px] text-[#151515] font-bold font-["Inter"] leading-[130%] '>We Help brands with high quality services</h1>
            <p className='w-[604px] leading-[26px] text-base text-[#737373] font-normal font-["Inter"] pt-5 pb-8'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, 
             by injected humour, or randomised words which don't look.</p>
             <Button text="Get Started"/>
            </div>
            <div className='w-1/2'>
            <Image src={Imagepart}/>
            </div>
            </Flex>


        </Container>



    </section>
    


    
  )
}

export default Banner