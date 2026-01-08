import React from 'react'
import Container from '../componants/Container'
import Flex from '../componants/Flex'
import Card from '../componants/Card'
import ClientsCard from '../componants/ClientsCard'

const Clients = () => {
  return (
    <section className='pb-[96px]'>
        <Container>
            <div>
                <h2 className='text-[45px] text-[#151515] font-bold font-["Inter"] text-center'>Some Client Reviews</h2>
        <p className='w-[610px] mx-auto pt-5 pb-[50px] text-base text-[#737373] font-normal font-["Inter"] text-center leading-[26px]'>There are many variations of passages of Lorem Ipsum available, 
            but themajority  have suffered alteration in some form.</p>
            </div>
            
            
                    <ClientsCard/>


        </Container>




    </section>
  )
}

export default Clients