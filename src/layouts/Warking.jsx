import React from 'react'
import Container from '../componants/Container'
import Flex from '../componants/Flex'
import ListItem from '../componants/ListItem'
import Workcard from '../componants/Workcard'
import Cardone from '../assets/card 1.png'
import Cardtwo from '../assets/card 2.png'
import Cardthree from '../assets/card 3.png'
import Cardfour from '../assets/card 4.png'
import Cardfive from '../assets/card 5.png'
import Cardsix from '../assets/card 6.png'


const Warking = () => {
  return (
    <section className='bg-[#F3F3F3] pt-[150px] pb-[150px]'>
        <Container>
            <h2 className='text-[45px] text-[#151515] font-bold font-["Inter"] text-center'>Our Recent Work</h2>
        <p className='w-[610px] mx-auto pt-5 text-base text-[#737373] font-normal font-["Inter"] text-center leading-[26px]'>There are many variations of passages of Lorem Ipsum available,
             but themajority  have suffered alteration in some form.</p>
                <div className="">
                    <ul className='flex pt-8 gap-x-[150px]'>
                    <ListItem text="All"/>
                    <ListItem text="Mobile Design"/>
                    <ListItem text="Web design"/>
                    <ListItem text="Branding"/>
                    <ListItem text="Illustration"/>
                    <ListItem text="Digital Marketing"/>

                </ul>
                </div>
               
                <Flex className="flex-wrap gap-6">
                     <Workcard image= {Cardone} tittle="Task Management App" text="This is a task management application that can help you be more "/>
                     <Workcard image= {Cardtwo} tittle="Saas Landing Page Design" text="This is a task management application that can help you be more "/>
                     <Workcard image= {Cardthree} tittle="App Design" text="This is a task management application that can help you be more "/>
                     <Workcard image= {Cardfour} tittle="Landing Page Design" text="This is a task management application that can help you be more "/>
                     <Workcard image= {Cardfive} tittle="Dashboard Design" text="This is a task management application that can help you be more "/>
                     <Workcard image= {Cardsix} tittle="Web App Design" text="This is a task management application that can help you be more "/>

                </Flex>
             



        </Container>



    </section>
  )
}

export default Warking