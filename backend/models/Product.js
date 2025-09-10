import { Schema, model } from 'mongoose';

const ProductSchema = new Schema(
  {
    src: String,
    heading: String,
    desc: String,
    price: Number,
    images: [String],
    gender: {
      type: String,
      enum: ['men', 'women', 'unisex', 'kids']
    },
    category: {
      type: String,
      enum: ['footwear', 'beauty'] // Added 'beauty' here
    },
    instock:{
      type:Boolean,
      default:true,
    },
  },
  {
    timestamps: true
  }
);

export default model('Product', ProductSchema);
