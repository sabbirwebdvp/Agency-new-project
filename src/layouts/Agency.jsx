import React from 'react'
import Container from '../componants/Container'
import Agencycard from '../componants/Agencycard'
import Flex from '../componants/Flex'
import Groupone from '../assets/group 1.png'
import Grouptwo from '../assets/group 2.png'
import Groupthree from '../assets/group 3.png'
import Image from '../componants/Image'
import Grouplogo from '../assets/grouplogo.png'

const Agency = () => {
  return (
    <section className='py-[150px]'>
        <Container>
            <Flex className="items-end">
                <div className='w-7/12'>
            <h2 className='w-[500px] text-[45px] text-[#151515] font-bold font-["Inter"]'>Why You Should Choose Agenc</h2>
        <p className='w-[508px] pt-5 text-base text-[#737373] font-normal font-["Inter"] leading-[26px] pb-[85px]'>There are many variations of passages of Lorem Ipsum available, 
            but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>


        <Flex className= "gap-x-[61px]">
            <Agencycard image={Groupone} tittle="Innovative Ideas" text="Because each project is different, we adapt to your business model."/>
            <Agencycard className="mt-10" image={Grouptwo} tittle="Dedicated Support" text="We provide 24/7 support for all our clients and serve them professionally."/>
        </Flex>
        <div className='pt-[42px] ml-[200px]'>
            <Agencycard image={Groupthree} tittle="Honest Pricing" text="Pricing on projects are based on various analyzes and are cost effective."/>

        </div>
        
            </div>
            <div className='w-5/12'>
            <Image src={Grouplogo}/>
            
            </div>





            </Flex>





        </Container>






    </section>
  )
}

export default Agency