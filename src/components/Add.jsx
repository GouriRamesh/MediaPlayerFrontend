import { faCloudArrowUp, faFilm } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { allVideoApi } from '../services/allApi';
import { alignPropType } from 'react-bootstrap/esm/types';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

function Add({setAddVideoStatus}) {
  const [show, setShow] = useState(false);
  const [vedioDetails, setVedioDetails] = useState({
    caption: "",
    imgUrl: "",
    embedLink: ""
  })
  console.log(vedioDetails);
  //  https://www.youtube.com/watch?v=_jovpdcYDQU
  // https://youtu.be/_jovpdcYDQU?si=v7nt37Sub0jD0q8H
  // <iframe width="699" height="402" src="https://www.youtube.com/embed/_jovpdcYDQU" title="Homebody in New York | Feels like winter so cooking cozy meals, said yes to the dress, holiday shops" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><></>
  const getLink = (e) => {
    const link = e.target.value
    if (link.startsWith('https://youtu.be/')) {
      // const embed =link.slice(17,28)
      setVedioDetails({ ...vedioDetails, embedLink: `https://www.youtube.com/embed/${link.slice(17, 28)}` })
    }
    else {
      //  const embed= link.slice(-11)
      setVedioDetails({ ...vedioDetails, embedLink: `https://www.youtube.com/embed/${link.slice(-11)}` })
    }
  }
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleUpload = async (e) => {
    e.preventDefault()

    const result = await allVideoApi(vedioDetails)

    if (result.status >= 200 && result.status < 300) {
      alert('vedio added succesfully')
      handleClose()
      setAddVideoStatus(result.data)
    }
    else {
      alert("Something went wrong")
      console.log(result);

    }

  }

  return (
    <>
      <div className='d-flex align-items-center'>
        <h5>Upload new Video </h5>
        <button onClick={handleShow} className='btn fs-5 '><FontAwesomeIcon icon={faCloudArrowUp} /></button>
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title className='text-warning'><FontAwesomeIcon icon={faFilm} className='me-2' />Upload Videos</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Please fill the following details</p>
          <form className='border rounded p-3'>
            <input className='form-control mt-1' type="text" placeholder='Video Caption' onChange={(e) => setVedioDetails({ ...vedioDetails, caption: e.target.value })} name="caption" />
            <input className='form-control mt-2' type="text" placeholder='Video Image' onChange={(e) => setVedioDetails({ ...vedioDetails, imgUrl: e.target.value })} name="imgUrl" />
            <input className='form-control mt-2' type="text" placeholder='Video Url' onChange={(e) => getLink(e)} name="embedLink" />
          </form>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="warning" onClick={(e) => handleUpload(e)}>
            upload
          </Button>
        </Modal.Footer>
      </Modal>

      {/* <ToastContainer position='top-center' theme='colored' autoClose={2000} /> */}
    </>
  )
}

export default Add