import prisma from "../../config/db.js";
import dayjs from "dayjs";
import ApiResponse from "../../utils/ApiResponse.js";
import sendResponse from "../../utils/sendResponse.js"; 
import { StatusCodes } from "http-status-codes";

export const booking =async(req,res) =>{

    // withTransaction() automatically aborts the transaction if an error is thrown inside its callback.
// So you do not need to manually call session.abortTransaction() in your current implementation.


    try{

        const {hotelId,roomId,roomCount,checkIn,checkOut}=req.body;
        const userId = req.userId;
        
        // const checkInDate = new Date(checkIn);
        // const checkOutDate = new Date(checkOut);
        // const milisecondsPerDay= 24*60*60*1000;

        // const expectedNight = (checkOutDate - checkInDate) / milisecondsPerDay;
        const expectedNight = dayjs(checkOut).diff(dayjs(checkIn),"day");
   
         const result=await prisma.$transaction( async(tx)=>{

        const hotel = await tx.hotel.findUnique({
            where:{
                id:hotelId
            }
        });
    
        if(!hotel){
            const error= new Error("hotel not found");
            error.status=404;
            throw error;
        }
        
        const room = await tx.room.findUnique({
            where:{
                id:roomId
            }
        });

        if(!room){
            const error= new Error("room not found");
            error.status=404;
            throw error;  }
        
        if(room.hotelId !== hotelId){
            const error= new Error("room not belongs to this hotel");
            error.status=404;
            throw error;
        }

        const inventories = await tx.inventory.findMany({
            where:{
                hotelId,
                roomId,
                date:{
                    gte:checkIn,
                    lt:checkOut
            }
            }
            
        });

        if(inventories.length !== expectedNight){
            const error= new Error("Inventory not available for all selected dates");
            error.status=409;
            throw error;  
        }

        const unavaliableInventory = inventories.find((inventory) =>{
            const avaliableRooms = inventory.totalCount - inventory.bookedCount;
            console.log(avaliableRooms);
            return (
                inventory.close !==false || avaliableRooms <roomCount
            )
        });

        if(unavaliableInventory){
            const error= new Error("Room availability changed.Please select another date");
            error.status=409;
            throw error;
        }
           
            // const paymentSuccess =true;
            // if(!paymentSuccess){
            //      const error= new Error("Inventory not available for all selected datePayment required");
            //         error.status=402;
            //         throw error;
            // }
            let modifiedCount=0;

            for(const inventory of inventories){
                const result = await tx.inventory.updateMany({
                    where:{
                        id:inventory.id,
                        close : false,
                        bookedCount : {
                            lte: inventory.totalCount-roomCount
                        }
                    },
                    data:{
                        bookedCount:{
                            increment : roomCount
                        },
                        close:inventory.bookedCount+roomCount === inventory.totalCount
                    }
                });
                modifiedCount += result.count; 
            }
            
            if(modifiedCount !== expectedNight){
                const error= new Error("Room avaliability Changes select other date");
                    throw error;
            }

               const booking = await tx.booking.create({
                   data:{ hotelId,
                    roomId,
                    userId,
                    roomCount,
                    checkInDate:checkIn,
                    checkOutDate:checkOut,
                    status:"pending",
                    paymentId:null}
        });

            if(!booking){
                const error= new Error("booking failed");
                    error.status=400;
                    throw error;
            }
                return booking;
             });
            return res.status(201).json({message:"booking created successfully",bookingData:result});
        
    }catch(error){
        console.log(error);
        
         return res.status(error.status || 500).json({
        message: error.message || "Internal server error"
    });
    }
}