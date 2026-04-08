import { loginSchema } from "@/app/utils/validators";
import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import { loginUser } from "@/app/services/auth.service";


export async function POST(req:Request){
    try{
        await connectDB();

        const body = await req.formData();

        const parsedData = loginSchema.parse(Object.fromEntries(body.entries()));

        const {user,accessToken, refreshToken} = await loginUser(parsedData.email, parsedData.password);

        const res = NextResponse.json({user}, {status:201});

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
        return NextResponse.json({
            error: error.message || "Login failed"
        }, {status:400})
    }
}