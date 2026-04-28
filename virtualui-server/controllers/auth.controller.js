// for the authentication we are going to learn the req and response part 
import User from "../models/user.model.js";
import {genToken} from "../configs/token.js"
export const googleAuth = async (req , res) =>{
    try{
        const {name , email } = req.body;
        let user = await User.findOne({email});
        if(!user){
            user = await User.create({
                name , email
             })
        }
        // we find the user in our database if not found then we create a new user and then we send the user data to the client 
        // now authentication part 
        let token = await genToken(user._id)

        res.cookie("token" , token , {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7*24*60*60*1000
        })
        return res.status(200).json(user);

    }catch(error){
            return res.status(500).json({message : `google auth error ${error.message}`})
        }
}

export const logOut = async (req , res) =>{
    try{
        await  res.clearCookie("token" , {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
        })
        return res.status(200).json({message : "logged out successfully"    })
    }catch(error){
        return res.status(500).json({message : `failed to logout error ${error.message}`})
    }
}