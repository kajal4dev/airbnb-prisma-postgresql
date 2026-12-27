import bcrypt from "bcrypt";
import sendResponse from "../../utils/sendResponse.js";
import { StatusCodes } from "http-status-codes";
import ApiResponse from "../../utils/ApiResponse.js";
import prisma from "../../config/db.js";
const signUp = async(req,res,next)=>{
    try{
        const {firstName,lastName,email,password} = req.body;
        const hashPassword = await bcrypt.hash(password,10);

        const existingUser = await prisma.user.findUnique({
            where:{
                email}
            });

        if(existingUser){
            return sendResponse(res, new ApiResponse(StatusCodes.CONFLICT, "Email already exists" ));
        }
        const user = await prisma.user.create({
           data: {
            firstName,
            lastName,
            email,
            password:hashPassword,
            role:"guest"
        }
    });
        if(!user){
            return sendResponse(res,new ApiResponse(StatusCodes.INTERNAL_SERVER_ERROR,"Failed to create user"));
        }
        if(user){
            return sendResponse(res,new ApiResponse(StatusCodes.CREATED,"User created successfully",user));
        }

    }catch(error){
        console.log(error.message);
        next(error);
    }
}
 export default signUp;