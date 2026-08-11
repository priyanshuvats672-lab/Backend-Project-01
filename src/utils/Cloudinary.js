import { v2 as cloudinary } from 'cloudinary';
import fs from "fs"

    // Configuration
    cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET 
    });

    const uploadCloundinary = async(localFilePath)=>{
        try {
            if(!localFilePath) return null;

            //uplod the file to the cloudinary
            const uploadResult = await cloudinary.uploader.upload(localFilePath , {
                resource_type:"auto"
            })
            //file is uploaded 
            console.log("file is uploaded successfully", uploadResult.url);
            return uploadResult;
            
        } catch (error) {
            fs.unlinkSync(localFilePath) // remove the locally saved temporary file as the upload operation failed
            return null
        }
    }
    
   export {uploadCloundinary};