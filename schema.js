const Joi = require('joi');

const listingSchema = Joi.object({
    listing : Joi.object({
        title : Joi.string().required(),
        description : Joi.string().required(),
        price : Joi.string().required(),
        location : Joi.string().required(),
        country : Joi.number().required(),
        image: Joi.string().allow("", null)
    }).required()
})
