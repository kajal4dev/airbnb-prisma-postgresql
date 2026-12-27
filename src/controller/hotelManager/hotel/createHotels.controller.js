import prisma from  "../../../config/db.js";

export const createHotels = async(req,res)=>{
try{

    const {city,aminities,photos,active,contactInfoData}=req.body;
    const result = await prisma.$transaction(async (tx)=>{

        const contactInfo = await tx.contactInfo.create({
            data:{
                name: contactInfoData.name,
                completeAddress:contactInfoData.completeAddress,
                phoneNumber:contactInfoData.phoneNumber,
                location:contactInfoData.location ,
                email: contactInfoData.email
            }
        });

        const hotel = await tx.hotel.create({
            data:{
                city,
                aminities ,
                photos,
                active,
                contactInfo:{ 
                    connect:{
                            id:contactInfo.id
                }
            }
            },
            include:{
                contactInfo:true
            }
         }
        );
        return hotel;
    })
        return res.status(201).json({message:"Hotel created successfully", data:result});


}catch(error){
   console.log(error);
         return res.status(500).json({"message":"Failed to create hotel"});
 
}
}

