import Joi from "joi";

export const hotelIdRequestParam = Joi.object({
hotelId : Joi.number()
        .integer()
        .positive()
        .required()
});