import Joi from "joi";

export const roomRequestParams = Joi.object({
    hotelId : Joi.number()
            .integer()
            .positive()
            .required(),

    roomId:Joi.number()
            .integer()
            .positive()
            .required(),
});