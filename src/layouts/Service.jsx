import React from 'react'
import Container from '../componants/Container'
import Card from '../componants/Card'
import Flex from '../componants/Flex'
import Group from '../assets/group 22.png'
import Vector from '../assets/vector.png'
import Groupone from '../assets/group 23.png'
import Frameone from '../assets/frame.png'
import Frametwo from '../assets/frameone.png'
import Framethree from '../assets/frem.png'




const Service = () => {
  return (
   <section className='pt-[150px] pb-[103px]'>
    <Container>

        <h2 className='text-[45px] text-[#151515] font-bold font-["Inter"] text-center'>Our Provided Services</h2>
        <p className='w-[610px] mx-auto pt-5 text-base text-[#737373] font-normal font-["Inter"] text-center leading-[26px]'>There are many variations of passages of Lorem Ipsum available, 
            but themajority  have suffered alteration in some form.</p>
            <Flex className='flex-wrap gap-6 pt-[50px]'>
                <Card image={Group} tittle="Web Design" text="There are many variations of passages of Lorem Ipsum available, 
                but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look."/>
                <Card image={Vector}  tittle="UI/UX Design" text="There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form,
                 by injected humour, or randomised words which don't look."/> 
                <Card image= {Groupone}  tittle="Web Development" text="There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look."/>
                <Card image= {Frameone} tittle="Motion Graphics" text="There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look."/>
                <Card image= {Frametwo} tittle="3D Animation" text="There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look."/>
                <Card image= {Framethree} tittle="Digital Marketing" text="There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look."/>
            </Flex>

    </Container>



   </section>
  )
}

export default Service