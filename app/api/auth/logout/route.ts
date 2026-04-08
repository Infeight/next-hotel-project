import { connectDB } from "@/app/lib/db";
import { logoutUser } from "@/app/services/auth.service";
import { NextResponse } from "next/server";


export async function POST(req:Request){
    try{

        await connectDB();

        const body = await req.json();
        const { userId } = body;

        await logoutUser(userId);

        const res = NextResponse.json({message: "Logged out successfully"}, {status:200});

        res.cookies.set("accessToken", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 0
        });

        res.cookies.set("refreshToken", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 0
        });

        return res;
    }
    catch(error: any){
        return NextResponse.json({
            error: error.message || "Logout failed"
        }, {status:400})
    }
}
