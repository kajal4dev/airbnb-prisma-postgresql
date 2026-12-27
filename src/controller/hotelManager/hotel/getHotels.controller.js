import prisma from "../../../config/db.js";


export const getHotelById = async(req,res)=>{
    try{
        const {hotelId} =req.params;
    if(!hotelId){
        return res.status(401).json({"message":"hotelId is required"});
    }

    const hotels = await prisma.hotel.findUnique({
        where:{
            id:Number(hotelId)
        },
        include:{
            contactInfo:true
        }
    });

    if(!hotels){
        return res.status(404).json({"message":"hotel not found"});
    }

        return res.status(200).json({"message":"Hotel find successfully ","hotel":hotels});

    }catch(error){
        console.log(error.message);
        
        return res.status(500).json({"message":"Internal server error"});

    }

}

export const getHotels = async(req,res)=>{
    try{
    const hotels = await prisma.hotel.findMany({
        include:{
            contactInfo :true
        }
    });

    if(!hotels){
        return res.status(404).json({"message":"hotel not found"});
    }

        return res.status(200).json({"message":"Hotel find successfully ","hotel":hotels});

    }catch(error){
        console.log(error.message);
        
        return res.status(500).json({"message":"Internal server error"});

    }

}