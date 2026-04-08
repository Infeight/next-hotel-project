import { generateAccessToken, generateRefreshToken, hashPassword, comparePassword, verifyAccessToken, verifyRefreshToken } from "../lib/auth";
import User from "../models/user";


interface RegisterData {
    userName:string;
    email:string;
    password:string
}

export const registerUser = async(userData:RegisterData)=>{
    const {userName, password, email} = userData;

    const existingUser = await User.findOne({email:email});

    if(existingUser){
        throw new Error("User already exists.");
    }

    const hashedPassword = await hashPassword(password);

    const newUser = new User({
        userName:userName,
        email:email,
        password:hashedPassword
    })


    const accessToken = generateAccessToken({userId:newUser._id, userName:newUser.userName, email:newUser.email});
    const refreshToken = generateRefreshToken({userId:newUser._id, userName:newUser.userName, email:newUser.email});

    newUser.refreshToken = refreshToken;
    await newUser.save();

    return { newUser,accessToken, refreshToken };
}


export const loginUser = async(email:string, password:string) =>{

    const user = await User.findOne({email:email});

    if(!user){
        throw new Error("Invalid Credentials, user not found.");
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if(!isPasswordValid){
        throw new Error("Invalid Credentials, incorrect password.");
    }

    const accessToken = generateAccessToken({userId:user._id, userName:user.userName, email:user.email});
    const refreshToken = generateRefreshToken({userId:user._id, userName:user.userName, email:user.email});

    user.refreshToken = refreshToken;
    await user.save();

    return { user, accessToken, refreshToken };

}

export const logoutUser = async(userId:string) =>{
    const user = await User.findById(userId);

    if(!user){
        throw new Error("Invalid Credentials, user not found.");
    }

    user.refreshToken = undefined;
    await user.save();
}