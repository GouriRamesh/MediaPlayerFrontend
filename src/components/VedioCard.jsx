import { faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useState } from 'react';

import Modal from 'react-bootstrap/Modal';
import { addVideoHistory, deleteVideoApi } from '../services/allApi';


function VedioCard({video,setDeleteVideoStatus,isPresent}) {

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = async() => {//inorder to add video details to history
    setShow(true);
    const caption = video?.caption
    const url = video?.embedLink
    const time = new Date()
    const timeStamp= new Intl.DateTimeFormat("en-GB",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(time)
    console.log(timeStamp);
    
    const reqBody ={
       caption,url,timeStamp
    }

   const result = await addVideoHistory (reqBody)
   console.log(result);
   
  }

  // delete vedio
  const handleDelete= async(id)=>{
      const result= await deleteVideoApi(id)
      setDeleteVideoStatus(result.data)
  }

  const vedioDrag = (e,videoDetails)=>{
      // console.log(`draged video id is ${id}`);
      console.log(videoDetails);
      
      e.dataTransfer.setData("videoDetail",JSON.stringify(videoDetails))
  }

  return (
    <>
       <Card style={{ width: '100%' }} draggable onDragStart={(e)=>vedioDrag(e,video)} className='mt-4'>
      {!isPresent&&<Card.Img variant="top" onClick={handleShow} src={video?.imgUrl} height={'300px'} />
}      
<Card.Body>
        
        <div className='d-flex justify-content-between'>
          <Card.Title>{video?.caption}</Card.Title>
{    !isPresent&&      <Button variant="danger" onClick={()=>handleDelete(video?.id)}><FontAwesomeIcon icon={faTrashCan} /></Button>
}        </div>
      </Card.Body>
    </Card>


    <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{video?.caption}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <iframe width="100%" height="377" src={`${video?.embedLink}?autoplay=1`} title="Neeye Punchiri |  | Lokah | Hanan Sha | Reyan | Jakes Bejoy | Kalyani | Naslen | Dominic | Nimish " frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </Modal.Body>
      </Modal>
    </>
  )
}

export default VedioCard