import prisma from "../../../config/db.js";

export const deleteRoomById =async(req,res)=>{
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

        const deletedRoomCount = await prisma.room.deleteMany({
            where:{
                id:Number(roomId),
                hotelId:Number(hotelId)
            }
        });

        if(deletedRoomCount == 0){
             return res.status(404).json({"message":"Room not found or already deleted"});  
        }

        return res.status(200).json({"message":" Room deleted successfully"});  

    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal Server error"});

    }
} 