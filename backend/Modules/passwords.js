import mongoose from 'mongoose'

const PasswordsSchema= new mongoose.Schema({
    Url:{
        type:String,
        required:true,
    },
    username:{
        type:String,
    },
    password:{
        type:String,
        required:true,
    },
     createdby:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    }
},{timestamps:true});

const Passwords= mongoose.model('Passwords',PasswordsSchema);

export default Passwords;