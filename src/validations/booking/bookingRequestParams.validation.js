import Joi from "joi";

export const bookingRequestParams = Joi.object({
    bookingId : Joi.number()
    .integer()
    .positive()
    .required()
});