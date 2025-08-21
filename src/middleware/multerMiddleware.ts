
import { Request } from "express";
import multer from "multer";

// locally file store garnu vayo 
const storage = multer.diskStorage({
   
    destination : function(req:Request,file:Express.Multer.File,cb:any){
        cb(null,'./src/storage')
    }, 
    filename : function(req:Request,file:Express.Multer.File,cb:any){
        cb(null,Date.now() + "-" + file.originalname)
    }
})




export {multer,storage}