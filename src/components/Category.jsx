import React, { useEffect } from 'react'
import VedioCard from './VedioCard'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addVedioCategoryApi, getAllCategory, removeCategory, updateCategory } from '../services/allApi';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashCan } from '@fortawesome/free-solid-svg-icons';

function Category({ dragOut, setDragOut }) {
  const [show, setShow] = useState(false);
  // to get input value
  const [categoryName, setCategoryName] = useState("")
  // get video from category
  const [getAllCategoryVedio, setAllCategoryVideo] = useState([])
  // update all vedio in category
  const [updateStatus, setUpdateStatus] = useState(false)

  const [addStatus, setAddStatus] = useState(false)
  const handleClose = () => {
    setShow(false);
    setCategoryName("")
  }
  const handleShow = () => setShow(true);
  console.log(categoryName);

  const handleCategoryAdd = async () => {
    if (categoryName) {
      const reqBody = {
        categoryName,
        allVideos: []
      }
      const result = await addVedioCategoryApi(reqBody)
      console.log(result);
      if (result.status >= 200 && result.status < 300) {
        setCategoryName("")
        handleClose()
        alert('Category added successfully')
        setAddStatus(true)

      }
    }
    else {
      alert('Please add a category name')
    }

  }

  // get vedios from category
  const getCategory = async () => {
    const result = await getAllCategory()
    setAllCategoryVideo(result.data)
  }
  console.log(getAllCategoryVedio);



  // delete fn call
  const handleDelete = async (id) => {
    await removeCategory(id)
    setAddStatus(true)
  }

  const dragOver = (e) => {
    e.preventDefault()
  }

  const videoDrop = async (e, categoryDetails) => {
    console.log(categoryDetails);

    // console.log('category id',categoryId);
    const vDetails = JSON.parse(e.dataTransfer.getData("videoDetail"))
    console.log(vDetails);


    if (categoryDetails.allVideos.find(item => item.id == vDetails.id)) {
      alert('video already in the category')
    }
    else {
      categoryDetails.allVideos.push(vDetails)
      const result = await updateCategory(categoryDetails.id, categoryDetails)
      alert('Video added sucesfully')
      setUpdateStatus(true)
    }
    // categoryDetails.allVideos.push(vDetails)

  }

  // delete vedio from category
  const onDrag = (e, vedioId, categoryDetails) => {
    // console.log(vedioId,categoryDetails);
    const dataShare = { vedioId, categoryDetails }
    e.dataTransfer.setData("dataShare", JSON.stringify(dataShare))
  }

  useEffect(() => {
    setAddStatus(false)
    setUpdateStatus(false)
    setDragOut(false)
    getCategory()
  }, [addStatus, updateStatus, dragOut])
  return (
    <>
      <h5 className='mt-5 mt-md-0'>Category</h5>
      <button onClick={handleShow} className=' btn btn-warning mt-4 w-100'>Add Category</button>
      {getAllCategoryVedio?.length > 0 ?
        getAllCategoryVedio?.map((item) => (<div className='p-3 border rounded mt-4' droppable={'true'} onDragOver={(e) => dragOver(e)} onDrop={(e) => videoDrop(e, item)}>
          <div className='d-flex justify-content-between'>
            <p className='mb-4'>{item.categoryName}</p>
            <button className='btn btn-danger' onClick={() => handleDelete(item.id)}><FontAwesomeIcon icon={faTrashCan} /></button>
          </div>
          {item?.allVideos?.length > 0 ?
            item?.allVideos?.map((video) =>
            (<div draggable onDragStart={(e) => onDrag(e, video.id, item)}>
              <VedioCard video={video} isPresent={true} />
            </div>))
            : null}
        </div>))

        :
        <p className='text-danger mt-5'>No category added yet</p>
      }

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className='p-4 rounded border'>
            <input className='form-control' type="text" placeholder='Category Name' onChange={(e) => setCategoryName(e.target.value)} />
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="warning" onClick={handleCategoryAdd}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Category