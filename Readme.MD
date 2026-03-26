1)  # firsly timestamp 5.57   here we have added userRegister function in the route with an endpoint of /register and then we have added this route in server.js with the endpoint /api/user    and the we did post check on the thunder capi check okey 


2) # 5.10 and 7.25 are the important timestam for the installation of the dependencies okey 

3)  # CONNECTING FRONTEND OF USER WITH BACKEND TIME STAMP 9.24







pproductControllers.js  File



import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";
import axios from 'axios'


// ================= ADD PRODUCT =================
const addproduct = async (req, res) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

        const images = [];

        if (req.files?.image1) images.push(req.files.image1[0].path);
        if (req.files?.image2) images.push(req.files.image2[0].path);
        if (req.files?.image3) images.push(req.files.image3[0].path);
        if (req.files?.image4) images.push(req.files.image4[0].path);

        // Upload images to Cloudinary
        const imageUrl = await Promise.all(
            images.map(async (item) => {
                const result = await cloudinary.uploader.upload(item, {
                    resource_type: "image"
                });
                return result.secure_url;
            })
        );

        const product = new productModel({
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestseller: bestseller === "true",
            sizes: sizes ? JSON.parse(sizes) : [],
            image: imageUrl,
            date: Date.now()
        });

        await product.save();

        res.json({
            success: true,
            message: "Product Added",
            product
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message
        });
    }
};


// ================= LIST PRODUCT =================
const listproduct = async (req, res) => {
    try {
        const products = await productModel.find({});

        res.json({
            success: true,
            products
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message
        });
    }
};


// ================= SINGLE PRODUCT =================
const singleproduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await productModel.findById(id);

        if (!product) {
            return res.json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            product
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message
        });
    }
};


// ================= REMOVE PRODUCT =================
// ================= REMOVE PRODUCT =================
const removeproduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await productModel.findByIdAndDelete(id);

        if (!product) {
            return res.json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            message: "Product Removed"
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message
        });
    }
};

export { addproduct, listproduct, removeproduct, singleproduct };












////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

http://localhost:4000/api/product/remove/69c42923c45b81b111e17073
token    -- eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFycGl0bmV3YWxsQGdtYWlsLmNvbSIsImlhdCI6MTc3NDQ1NTg5NCwiZXhwIjoxNzc0NTQyMjk0fQ.RURgjtPEE2qAILf1ZMMZR8mtZmjs4YPTn6h2xStVC78



import upload from "../middleware/multer.js";