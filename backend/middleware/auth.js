

import jwt from 'jsonwebtoken'

const authUser = async (req, res, next) => {
   const { token } = req.headers; 

    if (!token) {
        return res.json({ success: false, message: 'Not Authorized Login Again' });
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        // Attach decoded token data to request for later use
        req.body.userId = token_decode.id
      next()
    } catch (error) {
        console.log(error)
   res.json({ success: false,  message:error.message });
    }
};

export default authUser;
