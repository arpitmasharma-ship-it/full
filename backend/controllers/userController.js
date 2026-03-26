/////  Here we will Write The Logic By Which the user can login in and Register 

import userModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"


const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)  /// this  id created automatically  when user is created but THe Secret Key Is genereted by us Mainuly 
}




/// Route for user Login  \
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body; /// take email and password from the body 

        // Check user exists
        const user = await userModel.findOne({ email });

        if (!user) {   // if user not exist then 
            return res.json({ success: false, message: "User does not exist" });
        }
///// if user exist and now we have To compae the password 
        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {  // if password not matches then 
            return res.json({ success: false, message: "Invalid Credentials" });
        }
    //// if password matches then now we have to create a  token and then send it to the user 
        // Generate token 
        const token = createToken(user._id); //creating token 
        res.json({ success: true, token }); // sending token

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};


/// Routes for user Registration \ 

const registerUser = async (req, res) => {
    // res.json({ msg: "Register Api Working" }); // to check whether it is workin or not 

    try {
        const { name, email, password } = req.body; /// Here we hasve taken the name , email , password from the body 

        /// (CHECK-1)   /////  Check wheter User is already available or not with this email id okey 
        const exists = await userModel.findOne({ email }); /// if any user is available with this emkail id then it will be stored in this exists okey 

        if (exists) {   ///// if user with email exists then 
            return res.json({ success: false, message: "User Already Exist With This Email Id  " });
        }


        ////// Validating Email Formate And Strong Password OKey 
        if (!validator.isEmail(email)) {   //// if email is not validated then 
            return res.json({ success: false, message: "Please Enter A Valid Email " })
        }

        if (password.length < 8) {   //// if email is not validated then 
            return res.json({ success: false, message: "Please Enter A Strong Password" })
        }


        ///// Hashing USer Password 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);



        //// If NOW User Email is Valid And  hashedPassword is Strong then WE have to create the account of thwe user \

        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        })
        const user = await newUser.save()
        //// After Adding above all Our user wil be added in the database okey / 
        //***** WhenEver A user is created then with creation of user a _id is also creatyed okEY  And By Using This Id We will generate a Token Okey   */

        // NOw Here Ww Will Provide A token By whcih user  can login in the appliction  / 
        const token = createToken(user._id);
        res.json({ success: true, token })




    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }



};



/// Routes for Admin Login

const adminLogin = async (req, res) => {
  try {
    // 1️⃣ Get email and password from request body
    const { email, password } = req.body;

    // 2️⃣ Check if entered credentials match admin credentials stored in .env
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      
      // 3️⃣ If credentials are correct → create JWT token
      // We pass an object (payload) inside token (best practice)
      const token = jwt.sign(
        { email },                 // payload (data inside token)
        process.env.JWT_SECRET,    // secret key
        { expiresIn: "1d" }        // optional: token expiry
      );

      // 4️⃣ Send success response with token
      return res.status(200).json({
        success: true,
        token,
        message: "Login Successful"
      });

    } else {
      // 5️⃣ If credentials are wrong → send error response
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials"
      });
    }

  } catch (error) {
    // 6️⃣ If any server error occurs
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export { loginUser, registerUser, adminLogin }