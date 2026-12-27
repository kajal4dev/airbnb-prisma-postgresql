import prisma from "../config/db.js";
export const authorization =(...allowedRoles)=>{
    return async(req,res,next)=>{
        try{
            const userRole = await prisma.user.findUnique({
                where:{
                    id:req.userId
                },
                select:{
                    role:true
                }
            }
            );
    
            if(!userRole){
                return res.status(401).json({
                    message: "User authentication required"
                });
            }
            if( !allowedRoles.includes(userRole.role)){
                return res.status(403).json({"message":"Access denied"});
            }
            next();
    }catch(error){
         console.log(error.message);
         return res.status(500).json({"message":"Internal Server Error"});
    }
    }
}