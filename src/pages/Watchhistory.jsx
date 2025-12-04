import { faHouse, faTrashCan } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { deleteVideoHistory, getVideoHistoryApi } from '../services/allApi'
import { useState } from 'react'
faHouse


function Watchhistory() {
// create a state to fetch the data that is being loaded in the inspect line15
 const [allVideo,setAllVideo] =useState([])
  // to display content onces watched in the table while loading the page

  const getVideoHistory = async()=>{
    const result = await getVideoHistoryApi()
    // console.log(result);
    if(result.status>=200 && result.status<300){
      setAllVideo(result.data)
    }
  }
  console.log(allVideo);
  

  useEffect(()=>{
   getVideoHistory()
  },[])

  // to delete video from history
  const handleDeleteVideo = async(id)=>{
     await deleteVideoHistory(id)
     getVideoHistory()//this is given to autorefresh scenerio
  }
  return (
    <>
     <div className="row w-100 my-5">

      <div className='d-flex justify-content-between p-md-5'>
          <h5>Watch History</h5>
          <h5><Link to={'/home'} style={{textDecoration:'none',color:'white'}}><FontAwesomeIcon icon={faHouse}  className='me-2'/><span className='hide'>Back Home</span></Link></h5>
      </div>

      <div className="col-md-2"></div>
      <div className="col-md-8">
        {allVideo.length>0?<table className='table mt-5'>
          <thead>
            <tr>
              <th> sl.No</th>
              <th>Caption</th>
              <th>Url</th>
              <th>TimeStamp</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            
             {allVideo?.map((item,index)=>(<tr>
              <td>{index+1}</td>//index was given instead of id bcz id stores the orderthe vedio gets stored in the local server
              <td>{item.caption}</td>
              <td><Link to={item.url} target='_blank'>{item.url}</Link></td>
              <td>{item.timeStamp}</td>
              <td><button className='btn btn-danger'onClick={()=>handleDeleteVideo(item.id)}><FontAwesomeIcon icon={faTrashCan} /></button></td>
            </tr>))}
             
          </tbody>
        </table>
        :
        <p className='text-danger fs-5 mt-5'>Nothing to display</p>}
      </div>
      <div className="col-md-2"></div>
     </div>
    </>
  )
}

export default Watchhistory