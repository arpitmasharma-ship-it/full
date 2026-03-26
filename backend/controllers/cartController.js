







// add products to user cart

import userModel from "../models/userModel.js";

// Function to add an item to a user's cart
const addToCart = async (req, res) => {
  try {
    // Extract userId, itemId, and size from the request body
    const { userId, itemId, size } = req.body;

    // Find the user by ID
    const userData = await userModel.findById(userId);

    // Get the user's cart data (initialize if empty)
    let cartData = await userData.cartData;

    // If the item already exists in the cart
    if (cartData[itemId]) {
      // If the size already exists, increment quantity
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        // If size doesn’t exist yet, initialize with 1
        cartData[itemId][size] = 1;
      }
    } else {
      // If item doesn’t exist yet, create it with the given size
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }
  

     await userModel.findByIdAndUpdate(userId, {cartData})

     res.json({success :true  ,message : "Added To Cart"})
 

  } catch (error) {
    // Handle errors gracefully
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};


// update user cart
// update user cart
const updateCart = async (req, res) => {
    try {
        const { userId, itemId, size, quantity } = req.body;

        // Find user by ID
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

       
        cartData[itemId][size] = quantity;

        // Save updated cart back to database
        await userModel.findByIdAndUpdate(userId, { cartData });

        res.json({ success: true, message: "Cart Updated" });
    } catch (error) {
        console.error(error);
        res.json({ success: false, message: error.message });
    }
};



// get user cart data
const getUserCart = async (req, res) => {
    try {
        const { userId } = req.body;

        // find user by ID
        const userData = await userModel.findById(userId);

        // access cart data
        let cartData =  await userData.cartData;

        // send response
        res.json({ success: true, cartData });
    } catch (error) {
        console.error(error);
        res.json({ success: false, message: error.message });
    }
};




export { addToCart, updateCart, getUserCart }
