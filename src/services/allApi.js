import { commomApi } from "./commonApi"
import { serverUrl } from "./serverUrl"

// api to add video to local server
export const allVideoApi =async (reqBody)=>{

     return await commomApi('POST',`${serverUrl}/allVideos`,reqBody)
}

// to get all vedios from local server

export const getAllVideoApi = async()=>{
     return await commomApi('GET',`${serverUrl}/allVideos`,"")
}

// api to delete video from server
export const deleteVideoApi = async(id)=>{
     return await commomApi('DELETE',`${serverUrl}/allVideos/${id}`,{})
}

// api to add video to watch history
export const addVideoHistory = async (reqBody)=>{
     return await commomApi('POST',`${serverUrl}/history`,reqBody)
}

// api to get all videos from history 
export const getVideoHistoryApi =async()=>{
     return await commomApi('GET',`${serverUrl}/history`,"")
}

// api to delete video history from history
export const deleteVideoHistory =async(id)=>{
     return await commomApi('DELETE',`${serverUrl}/history/${id}`,{})
}

// api to add vedio to category
export const addVedioCategoryApi = async(reqBody)=>{
     return await commomApi('POST',`${serverUrl}/category`,reqBody)
}

// api to get all category
export const getAllCategory = async()=>{
     return await commomApi("GET",`${serverUrl}/category`)
}

// delete category from server
export const removeCategory = async(id)=>{
     return await commomApi("DELETE",`${serverUrl}/category/${id}`,{})
}

// api to update all video array in category server
export const updateCategory = async(id,reqBody)=>{
     return await commomApi('PUT',`${serverUrl}/category/${id}`,reqBody)
}