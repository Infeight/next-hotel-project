import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
    hotelId:{
        type:String,
        required: true
    },
    date:{
        type:String,
        required:true
    },

    availableRooms:{
        type:Number,
        default:25
    },

    totalRooms:{
        type:Number,
        default:25
    }
},
 { timestamps:true }
)

inventorySchema.index({hotelId:1, date:1}, {unique: true});

const Inventory = mongoose.models.Inventory || mongoose.model('Inventory', inventorySchema);

export default Inventory;