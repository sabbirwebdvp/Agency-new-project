
import React from 'react'
import Container from '../componants/Container'
import Flex from '../componants/Flex'
import Pic from '../assets/pic1.png'
import Image from '../componants/Image'
import ListItem from '../componants/ListItem'
import Button from '../componants/Button'
const Navbar = () => {
  return (
    <nav className='py-10'>
    <Container>
        <Flex className="justify-between items-center">
        <div> 
            <Image src={Pic}/>
        </div>
        <div>
            <ul className='flex gap-x-12'>
            <ListItem text="Home"/>
            <ListItem text="About"/>
            <ListItem text=" Service"/>
            <ListItem text="Careers"/>
            <ListItem text="Contact"/>
            </ul>
        </div>
        <div>
            <Button  text=" Contact"/>


        </div>
        </Flex>

    </Container>
    </nav>
  )
}

export default Navbar