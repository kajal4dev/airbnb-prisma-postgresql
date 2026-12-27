import Joi from "joi";

export const addGuestToTheBookingSchema = Joi.object({
    guestId : Joi.number()
    .integer()
    .positive()
    .required()
});