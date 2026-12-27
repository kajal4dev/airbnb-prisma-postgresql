import prisma from "../../../config/db.js";

export const updateHotelById =async(req,res)=>{
    
try{
    const {hotelId} = req.params;
    const {contactInfo,...hotelData} = req.body;


    const result = await prisma.$transaction(async(tx)=>{
    
        const hotel = await tx.hotel.findUnique({
        where: {
            id: Number(hotelId)
        }
    });        

        if(!hotel){
           const error = new Error("Hotel not found");
               error.status =404; 
               throw error;                                                                                                       
        }

        if(contactInfo !==undefined){
            
            const contactInfoId = hotel.contactInfoId;

            if(!contactInfoId){
                const error = new Error("Hotel contactInfo Id not found");
                        error.status="404";
                        throw error;
            }

             await tx.contactInfo.update({
            where:{
                id : contactInfoId
            },
            data:{
                ...contactInfo
            }  
        }); 
             }

             if ( Object.keys(hotelData).length > 0) {

                await tx.hotel.update({
                    where:{
                        id:Number(hotelId)
                    },
                    data:{
                        ...hotelData
                    }
                });
            }
            const hotelUpdatedData = await tx.hotel.findUnique({
                where :{
                    id : Number(hotelId)
                }
            });
            return hotelUpdatedData
        })
    

   

    return res.status(200).json({
            message: "Hotel updated successfully",
            data: result
        });


    

} catch(error){
    console.log(error);
    if(error.code ==="P2025"){
    return res.status(404).json({message: "Hotel not found" });
    }
    return res.status(500).json({
            message: error.message
        });
}
}

export const updateHotelDetailsById = async(req,res)=>{
try{
    const {hotelId} = req.params;
    const{contactInfo,...hotelData}= req.body;
    
    let updatedHotel;

    const result = await prisma.$transaction(async(tx)=>{
        const hotel = await tx.hotel.findUnique({
            where:{
                id:Number(hotelId)
            }
        });
        
        if(!hotel){
           const error = new Error("Hotel not found");
               error.status ="404"; 
               throw error;                                                                                                       
        }
        const contactInfoId = hotel.contactInfoId;

        if(!contactInfoId){
            const error = new Error("Hotel contactInfo Id not found");
                    error.status="404";
                    throw error;
        }
                await tx.contactInfo.update({
                        where:{
                            id:contactInfoId
                        },
                        data:{
                            ...contactInfo
                        }
                    });

            // if(!updateContactInfo){
            //     return res.status(404).json({"message":"hotel contactInfo not found"});
            // }

            updatedHotel = await tx.hotel.update({
            where:{
                id:contactInfoId
            },
            data:{
                ...hotelData
            },
            include:{
                contactInfo:true
            }
            });

            // if(!updatedHotel){
            //     const error = new Error("Hotel contactInfo Id not found");
            //         error.status="404";
            //         throw error;           
            //      }

            return updatedHotel;
            });
           

            return res.status(200).json({
                message: "Hotel updated successfully",
                data:result
            });
    

} catch(error){
    console.log(error);
    if(error.code=="P2025"){
        return res.status(404).json({
            message:"hotel/contactInfo not found"
        });

    }

    return res.status(500).json({
            message: error.message
        });
}
}