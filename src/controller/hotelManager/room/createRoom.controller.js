import prisma from "../../../config/db.js";


export const createRoom =async(req,res) =>{
    try{
        const {hotelId} = req.params;
        const id = Number(hotelId);

        const{photos,aminities,type,capacity,totalCount,basePrice} =req.body;

        const hotel = await prisma.hotel.findUnique({
            where:{
               id
            }
        });

        if(!hotel){
            return res.status(404).json({"message":"Hotel not found"});
        }

        if(photos ==undefined || aminities==undefined || !type || capacity==undefined || totalCount==undefined || basePrice == undefined){
             return res.status(400).json({"message":"All Input fields of hotels are required"});
        }

        const room = await prisma.room.create({
           data: {
            photos,
            aminities,
            type,
            basePrice,
            capacity,
            totalCount,
            hotelId :id
        },
        });

        if(!room){
             return res.status(400).json({message:"All Input fields of hotels are required"});
        }
             return res.status(201).json({message:"Room created successfully",data:room});

    }catch(error){
        console.log(error);
        return res.status(500).json({
        message: error.message
    });
    }
}