import React from 'react'
import { Col, Row } from 'react-bootstrap'
import Card from 'react-bootstrap/Card'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <>
      {/* use react bootstrap */}
      <Row className='w-100 mt-5 d-flex justify-content-center align-items-center ps-5 pe-5'>
        <Col md={1}></Col>
        <Col md={5} className='p-3'>
          <h3>Welcome to <span className='text-warning'>Media Player</span></h3>
          <p style={{ textAlign: 'justify' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt officia eligendi quidem suscipit quas culpa placeat nam accusantium reiciendis. Inventore possimus vitae eum libero soluta placeat illum quas commodi similique?Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tenetur unde, a provident excepturi sint eaque expedita nostrum? Autem doloremque voluptate nam blanditiis nesciunt accusamus nisi, consequuntur, veritatis, aliquam commodi cupiditate? </p>
          <Link to={'/home'}><button className='btn btn-warning mt-5'>Get Started</button></Link>
        </Col>
        <Col md={1}></Col>
        <Col md={5} className='d-flex justify-content-center align-items-center p-5'>
          <img src="https://media.tenor.com/lhlDEs5fNNEAAAAM/music-beat.gif" alt="no image" className='w-75' />
        </Col>
      </Row>

     <div className='container'>
        <h3 className='text-center mt-5'>Features</h3>
          <Row className='mt-5'>
            <Col md={1}></Col>
            <Col md={3}>
              <Card style={{ width: '100%' }} className='mt-2'>
               <div className='p-3'> <Card.Img variant="top" src="https://media.craiyon.com/2025-10-16/nzygtXpVQzaKBMuPc0AFLw.webp" height={'300px'} /></div>
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className='px-md-5'>
             <Card style={{ width:  '100%' }} className='mt-2'>
               <div className='p-3'> <Card.Img height={'300px'} variant="top" src="https://media.craiyon.com/2025-10-21/Q37x731LS9ChAqZuqqwL9w.webp" /></div>
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
             <Card style={{ width:  '100%' }} className='mt-2'>
               <div className='p-3'> <Card.Img height={'300px'} variant="top" src="https://i.pinimg.com/originals/bc/57/43/bc5743245f004c7ea45cd8a71991c661.gif" /></div>
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
             <Col md={1}></Col>
          </Row>
     </div>
      
    <div className="container-fluid my-5">
      <div className="row">
        <div className="col-md-1"></div>
        <div className="col-md-10 border border-secondary rounded my-5 p-3 border-2">
          <div className="row p-4">
            <div className="col-md-6">
                   <h3 className='text-warning'>Simple fast and PowerFul</h3>
                   <p className='mt-5'><span className='fs-4'>Play Everything</span> :Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem deserunt erat veniam recusandae minima aut blanditiis nihil veritatis quia unde natus praesentium sit .</p>
                   <p><span className='fs-4'>Play Everything</span>Lorem ipsum . Libero nam amet, reprehenderit ullam quasi quas doloremque ipsum amum architecto. Vel quasi aperiam, rerum cupiditate officiis enim voluptas?</p>
                   <p><span className='fs-4'>Play Everything</span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandat omnis vel libero, facilis blanditiis nihil veritatis quia unde natus praesentium sit!</p>
            </div>
            <div className="col-md-6">
              <iframe width="100%" height="400" src="https://www.youtube.com/embed/yDv0WSgXJVg?list=RDyDv0WSgXJVg" title="&quot;Senorita Zindagi Na Milegi Dobara&quot; Full HD Video Song | Farhan Akhtar, Hrithik Roshan, Abhay Deol" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
          </div>
        </div>
        <div className="col-md-1"></div>
      </div>
    </div>
    </>
  )
}

export default Landing