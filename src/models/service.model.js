const mongoose = require('mongoose');
const {toJSON, paginate} = require('./plugins');
const { required, number } = require('joi');

const serviceSchema = new mongoose.Schema(
    {
        name:
        {
            type:String,
            required:true,
            trim:true
        },
        description:
        {
            type:String,
            required:true,
            trim:true
        },
        category:
        {
            type:String,
            required:true,
            enum:['makeup','hair','photography','henna','styling']
        },
        price:
        {
            type:Number,
            required:true,
        },
        duration:
        {
            type:Number,
            required:true,
        },
        artist:
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true,
        },
    },
        {
            timestamps:true,
        }
);

serviceSchema.plugin(toJSON);
serviceSchema.plugin(paginate);

const Service = mongoose.model('Service', serviceSchema);

module.exports = Service;