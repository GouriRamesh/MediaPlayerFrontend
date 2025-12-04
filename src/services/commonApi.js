import axios from "axios"




export const commomApi =async(httpRequest,url,reqBody)=>{

    const reqConfig ={
        method: httpRequest,
        url,//if key and value name are same then key only can be given ex- url:url
        data:reqBody,
        headers: {'Content-Type':'application/json'}
    }

   return await axios(reqConfig).then((result)=>{
        return result
    }).catch((err)=>{
        return err
    })



}