import React from 'react'
import Container from '../componants/Container'
import Flex from '../componants/Flex'
import Image from '../componants/Image'
import Pic from '../assets/pic1.png'
import FooterList from '../componants/FooterList'

const Footer = () => {
  return (
    <footer className='pt-[150px]'>
        <Container>
            <Flex>
                <div className='w-4/12'>
                <Image src={Pic} alt="pic image"/>
                <p className='w-[326px] pt-[30px] text-base text-[#7B7B7B] font-normal font-["Inter"] leading-[26px]'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                </div>
                <div className='w-2/12'>
                <strong className=' text-xl text-[#151515] font-semibold font-["Inter"]'>About</strong>
                <ul className='mt-10 flex flex-col gap-y-5'>                
                    <FooterList text="About Us"/>
                    <FooterList text="Features"/>
                    <FooterList text="News"/>
                    <FooterList text="Careers"/>
                </ul>
                </div>
                <div className='w-2/12'>
                <strong className=' text-xl text-[#151515] font-semibold font-["Inter"]'>Company</strong>
                <ul className='mt-10 flex flex-col gap-y-5'>                
                    <FooterList text="Our Team"/>
                    <FooterList text="Partner With Us"/>
                    <FooterList text="FAQ"/>
                    <FooterList text="Blog"/>
                </ul>
                </div>
                <div className='w-2/12'>
                <strong className=' text-xl text-[#151515] font-semibold font-["Inter"]'>Support</strong>
                <ul className='mt-10 flex flex-col gap-y-5'>                
                    <FooterList text="About"/>
                    <FooterList text="Support Center"/>
                    <FooterList text="Feedback"/>
                    <FooterList text="Contact Us"/>
                    <FooterList text="Accesbility"/>
                    
                </ul>
                </div>
                <div className='w-2/12'>
                <strong className=' text-xl text-[#151515] font-semibold font-["Inter"]'>Get in touch</strong>
                <ul className='mt-10 flex flex-col gap-y-5'>                
                    <FooterList text="info@gmail.com"/>
                    <FooterList text="+88 0121 0212"/>
                    
                </ul>
                </div> 
            </Flex>

            <div className='text-base text-[#D0D0D0] font-normal font-["Inter"] border-t border-[#E8E8E8] text-center mt-12 pt-5 pb-[46px]'>
                <p>All credit goes to @agence.com</p>
            </div>


        </Container>



    </footer>
  )
}

export default Footer