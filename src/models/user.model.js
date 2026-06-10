const mongoose = require('mongoose');
const {toJSON,paginate} = require('./plugins');
const roles = ['client','artist','admin'];

const userSchema = new mongoose.Schema(
  {
      phone:
      {
        type:String,
        required:true,
        unique:true,
        trim:true,
      },
      name:
      {
        type:String,
        trim:true,
        default:true,
      },
      gender:
      {
        type:String,
        enum:['Male','Female','Other',''],
        default:'',
      },
      role:
      {
        type:String,
        enum:roles,
        default:'client',
      },
      isOnboarded:
      {
        type:Boolean,
        default:false,
      },
  },
  {
    timestamps:true,
  }
);

userSchema.plugin(toJSON);
userSchema.plugin(paginate);

userSchema.statics.isPhoneToken = async function(phone,excludeUserId)
{
  const user = await this.findOne({ phone, _id: { $ne: excludeUserId } });
  return !!user;
};

const User = mongoose.model('User', userSchema);

module.exports = User;