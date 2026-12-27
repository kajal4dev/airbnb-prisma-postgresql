import prisma from "../../../config/db.js";


export const getRoomsById = async(req,res)=>{
    try{
        const {hotelId,roomId} = req.params;

        const hotel = await prisma.hotel.findUnique({
            where:{
                id:Number(hotelId)
            }
        });

        if(!hotel){
            return res.status(404).json({"message":"Hotel not found"});
        }

        const room = await prisma.room.findFirst({
            where:{
                id:Number(roomId),
                hotelId:Number(hotelId)
            }
        });

        if(!room){
             return res.status(404).json({"message":"Room not found"});  
        }

        return res.status(200).json({"message":"Find Room successfully", roomData:room});  


    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal Server error"});
    }
}