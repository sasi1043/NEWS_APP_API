import React from 'react'
import { Badge } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';


const NavBar = ({setCategories}) => {
  return (
    <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand onClick={()=>setCategories('business')}>
            <Badge bg="light p-2" style={{color:'black'}}>
                News App
            </Badge>
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onClick={()=>setCategories('business')}>Buisness</Nav.Link>
            <Nav.Link onClick={()=>setCategories('sports')}>Sports</Nav.Link>
            <Nav.Link onClick={()=>setCategories('entertainment')}>Entertainment</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
  )
}

export default NavBar
