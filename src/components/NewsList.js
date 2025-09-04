import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import demoimg from './images/live-breaking-news-headline-with-blue-and-red-color-background.webp';

const NewsList = ({title,description,src,url}) => {
  return (
    <Card className='mb-3  d-inline-block mx-3  my-3 px-3 py-3' style={{ maxWidth:'345px' }}>
      <Card.Img style={{height:'200px',width:'300px'}} variant="top" src={src?src:demoimg} />
      <Card.Body>
        <Card.Title>{title?title.slice(0,50):'it is a title'}</Card.Title>
        <Card.Text>
          {description?description.slice(0,50):"It constist of paragraph with description"}
        </Card.Text>
        <Button variant="primary" href={url}>Read more</Button>
      </Card.Body>
    </Card>
  )
}

export default NewsList
