
export default async function ImageUpload(imageUri) {

    const CLOUD_NAME="djhi8i9ui";
    const UPLOAD_PRESET="ai-pocket-app";

    try{
        let data = new FormData();
        data.append("file",{
            uri:imageUri,
            type:"image/jpeg",
            name:`${Date.now()}_image.jpg`
        });
        data.append("upload_preset",UPLOAD_PRESET);

        const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,{
            method:"POST",
            body:data
        });

        const result = await res.json();
        return result.secure_url;
        
    }
    catch(err){
        console.error("Image upload error:",err);
        return null;
    }

}