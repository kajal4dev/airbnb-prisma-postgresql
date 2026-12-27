import prisma from "../../config/db.js";

export const addGuest =async(req,res)=>{
    try{
        const {bookingId} = req.params;
        const {guestId} = req.body;

        const userId = req.userId;

        // if(!bookingId || !guestId ||!userId){
        // return res.status(400).json({
        //     message: "Input fields are required"
        // });
        // }

        const booking = await prisma.booking.findFirst({
            where:{
                id:Number(bookingId),
                status:"confirm",
                userId:userId
            },
            select:{
                id:true
            }
        });

        if(!booking){
          return res.status(404).json({
            message: "Invalid booking or booking not confirm"
        });  
        }

        const guest = await prisma.guest.findFirst({
             where:{
                id:guestId,
                userId:userId
            },
            select:{
                id:true
            }
        });
        if(!guest){
          return res.status(404).json({
            message: "Invalid guest Id or this guest not belongs to use"
        });  
        }
      
        const addGuestToBooking = await prisma.bookingGuest.create(
           { data:{
                bookingId:Number(bookingId),
                guestId 
            }}
        );
        return res.status(201).json({
            message: "Guest user added successfully",data:addGuestToBooking
        });
        

    }catch(error){
        console.log(error.message);
        if(error.code ==="P2002"){
            return res.status(409).json({
            message: "Guest already exist to the list"
        });
        }

        return res.status(500).json({
            message: "Failed to add guest in the booking"
        });
    }
}