import React from 'react'
import Container from '../componants/Container'
import Flex from '../componants/Flex'
import SuccessRate from '../componants/SuccessRate'

const Success = () => {
  return (
    <section className='pt-[150px]'>
        <Container>
            <Flex className='bg-[#F8F6FE] py-[86px] px-12 rounded-[20px] items-center'>
                <div className='w-5/12'>
                <h6 className='text-[25px] text-[#6A4DF4] font-medium font-["Inter"]'>Our Success</h6>
                <h4 className='w-[387px] text-4xl text-[#151515] font-semibold font-["Inter"]'>West cost Brand makers-Global Edge</h4>
                </div>
                <div className='w-7/12'>
                <SuccessRate/>
                </div>




            </Flex>
        </Container>
    </section>
    

    
  )
}

export default Success