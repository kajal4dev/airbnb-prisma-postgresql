import prisma from "../../../config/db.js";

export const deleteHotel = async(req,res)=>{
    try{
        const {hotelId} = req.params;

        
        const result = await prisma.$transaction(async(tx)=>{
           
            const hotel = await tx.hotel.findUnique({
                where:{
                    id:Number(hotelId)
                }
            });

            if(!hotel){
              const error = new Error("Hotel not found");
                        error.status=404;
                        throw error;
            } 

            const contactInfoId = hotel.contactInfoId;

            if(!contactInfoId){
                const error = new Error("ContactInfo Id not found");
                        error.status=404;
                        throw error;
            }

            const deletedHotel = await tx.hotel.delete({
                where:{
                    id:Number(hotelId)
                }
             });
                const deletedContactInfo = await tx.contactInfo.delete({
                    where:{
                    id:Number(contactInfoId)
                }}
                );

                return {deletedHotel,deletedContactInfo};
                // if(!deletedContactInfo){
                //     const error = new Error("contactInfo not found or already deleted");
                //             error.status="404";
                //             throw error;
                //  }

                
        });

        return res.status(200).json({message:"Hotel deleted successfully",data:result});
    }catch(error){
        if(error.code=="P2025"){
        return res.status(404).json({
            message:"hotel or contactInfo not found or already deleted"
        });

    }
        return res.status(error.status || 500).json({"message":error.message});
    }

}