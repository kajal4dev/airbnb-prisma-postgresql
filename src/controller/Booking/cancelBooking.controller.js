import prisma from "../../config/db.js";
import dayjs from "dayjs";

export const cancelBooking = async(req,res)=>{
try{

    const {bookingId} = req.params;
    const result = await prisma.$transaction(async(tx)=>{

        const booking = await tx.booking.findFirst({
        where: {
            id : bookingId,
            userId:req.userId,
            status:{
                not:"cancel"
            }
        }
    });

        if(!booking){
            const error = new Error("Booking is already cancelled or does not exists");
             error.status =404;
             throw error;
        }

        const totalDays = dayjs(booking.checkOutDate).diff(dayjs(booking.checkInDate),"day");
        
        const inventories = await tx.inventory.findMany({
            where : {
                hotelId : booking.hotelId,
                roomId : booking.roomId,
                date:{
                    gte: booking.checkInDate,
                    lt : booking.checkOutDate
                }
            }
        });

// console.log(inventories);

let modifiedCount =0;

        for(const inventory of inventories){
           const result = await tx.inventory.updateMany({
            where:{
                    id:inventory.id
            },
            data:{
                    bookedCount : {
                        decrement :booking.roomCount
                },
                    close: inventory.bookedCount - booking.roomCount >= inventory.totalCount
            }
           }) ;
           modifiedCount +=result.count;
        }
        


    if(modifiedCount !== totalDays){
        const error= new Error("Failed to update inventory");
                        throw error;
    }
    //refund payment 
    // const cancelBookingStatus ={status:"cancel"};
    // const updatedBooking = await booking.findByIdAndUpdate(booking._id,cancelBookingStatus,
    //     {new:true,
    //     runValidators:true,
    //     session
    //     }
    // );

    const updatedBooking = await tx.booking.update({
        where:{
            id:bookingId
        },
        data:{
            status:"cancel"
        }
    });


    // if(!updatedBooking){
    //     const error= new Error("Failed to cancel booking");
    //     error.statusCode=400;
    //              throw error;
    // }

return updatedBooking;

    });

    return res.status(200).json({
            message: "Booking cancelled successfully", result : result
        });


}catch(error){
    console.log(error.message);
    return res.status(500).json({
            message: error.message
        });
}
}