import prisma from "../../config/db.js";
import { Prisma } from "../../../prisma/src/generated/prisma/index.js";

export const createGuest = async(req,res)=>{
try{
    const userId = req.userId;
    // const user = await User.findById(userId);

    // if(!user){
    //     return res.status(404).json({message:"user not found"});
    // } forgine key constarin it automatically search for userid exist or not

    const guest = await prisma.guest.create({
        data:{
            name:req.body.name,
            gender:req.body.gender,
            userId:userId
        }
    });

    if(guest){
        return res.status(201).json({message:"guest created successfully",guestData:guest});
    }

}catch(error){
    if(error instanceof Prisma.PrismaClientKnownRequestError){
        switch(error.code){
            case "P2002":
                    return res.status(409).json({message:"Guest is already exists"});

            case "P2003":
                    return res.status(400).json({message:"Invalid UserId "});

            case "P2011":
                    return res.status(400).json({message:"Required field cannot be null"});
        }
    }

    console.log(error);
        return res.status(500).json({message:"Failed to create guest"});

}
}