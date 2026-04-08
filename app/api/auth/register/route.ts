import { registrationSchema } from "@/app/utils/validators";
import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import { registerUser } from "@/app/services/auth.service";


export async function POST(req:Request){
    try{
        await connectDB();

        const body = await req.formData();

        const entries = Object.fromEntries(body.entries());

        const parsedData = registrationSchema.parse(entries);

        const {confirmPassword, ...userData} = parsedData;

        const {newUser,accessToken, refreshToken} = await registerUser(userData);

        const res = NextResponse.json({newUser}, {status:201});

    const isProd = process.env.NODE_ENV === "production";
    res.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });

    res.cookies.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

        return res;
    }

    catch(error: any){

        // if(error.name === "ZodError"){
        //     const errorMessage = error.errors[0].message;
        // return NextResponse.json({ error: errorMessage }, { status: 400 });
        // }

        return NextResponse.json({
            error: error.message || "Registration failed"
        }, {status:400})
    }
}