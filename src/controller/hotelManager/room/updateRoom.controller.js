import prisma from "../../../config/db.js";

export const updateRoomById =async(req,res)=>{
try{
    const {hotelId,roomId} =req.params;

    const hotel = await prisma.hotel.findUnique({
        where:{
            id:Number(hotelId)
        }
    });
    
    if(!hotel){
        return res.status(404).json({message:"hotel is not found"});
    }

    const existingRoom = await prisma.room.findFirst({
        where:{ id:Number(roomId),
            hotelId : Number(hotelId)
        }
    });
    
        if(!existingRoom){
            return res.status(404).json({message:"Room not found"});
        }


    const updatedRoom = await prisma.room.update({
       where: { id:existingRoom.id
        },
        data:{
          ...req.body,
        }
});
    // if(!updatedRoom){
    //     return res.status(404).json({message:"room not ufound"});
    // }
            return res.status(200).json({message:"Room updated successfully",data:updatedRoom});


}catch(error){
    if(error.code=="P2025"){
                return res.status(404).json({message:"room not found"});

    }
 console.log(error);
        return res.status(500).json({message:"Internal Server error"});

}
}