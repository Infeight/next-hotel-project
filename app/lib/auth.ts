import jsonwebtoken from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export const hashPassword = (password:string) => {
    return bcrypt.hash(password,10);
}

export const comparePassword = (password:string, hashedPassword:string) => {
    return bcrypt.compare(password,hashedPassword);
}

export const generateAccessToken = (payload:object)=>{
      return jsonwebtoken.sign(payload, process.env.JWT_SECRET!, {expiresIn: '1h'});
}

export const verifyAccessToken = (token:string) => {
    try{
        return jsonwebtoken.verify(token,process.env.JWT_SECRET!);
    } 
    catch (error) {
        throw new Error("Invalid or expired token");
    }
}

export const generateRefreshToken = (payload:object) => {
    return jsonwebtoken.sign(payload, process.env.JWT_REFRESH_SECRET!, {expiresIn: '7d'});
}


export const verifyRefreshToken = (token:string) => {
    try{
        return jsonwebtoken.verify(token,process.env.JWT_REFRESH_SECRET!);
    } 
    catch (error) {
        throw new Error("Invalid or expired token");
    }
}

