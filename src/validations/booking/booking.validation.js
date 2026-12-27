import Joi from "joi";

export const bookingValidationSchema = Joi.object({
    hotelId: Joi.number()
        .integer()
        .positive()
        .required(),

    roomId: Joi.number()
        .integer()
        .positive()
        .required(),

    roomCount:Joi.number()
    .required(),
    
    checkIn: Joi.date().iso().required(),

    checkOut: Joi.date()
        .iso()
        .greater(Joi.ref("checkIn"))
        .required(),

    roomCount: Joi.number()
        .integer()
        .positive()
        .min(1)
        .required(),

});