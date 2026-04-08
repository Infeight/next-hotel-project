import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { verifyAccessToken, verifyRefreshToken, generateAccessToken } from "@/app/lib/auth";
import User from "@/app/models/user";
import { connectDB } from "@/app/lib/db";
import { redirect } from "next/navigation";

export async function GET() {
  try {
    await connectDB();

    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const refreshToken = cookieStore.get("refreshToken")?.value;

    console.log("Access Token:", accessToken);
    console.log("Refresh Token", refreshToken)

    let decoded: any;

   
    if (accessToken) {
      console.log("Ver access tokem")
      try {
        decoded = verifyAccessToken(accessToken);
        console.log("Decoded Access Token:", decoded);
      } catch {
        decoded = null;
        console.log("Access token read failed")
      }
    }

   
    if (!decoded && refreshToken) {
      console.log("Verify refresh token")
      try {
        const refreshDecoded: any = verifyRefreshToken(refreshToken);

        const user = await User.findById(refreshDecoded.userId).select("-password");

        if (!user || user.refreshToken !== refreshToken) {
          console.log("Refresh token mismatch or user not found");
          return NextResponse.json({ user: null }, { status: 401 });
        }

        const newAccessToken = generateAccessToken({
          userId: user._id,
          userName: user.userName,
          email: user.email,
        });

        const res = NextResponse.json({ user });
       console.log(res);
        const isProd = process.env.NODE_ENV === "production";
        res.cookies.set("accessToken", newAccessToken, {
          httpOnly: true,
          secure: isProd,
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60,
        });

        return res;
      } catch (error: any) {
        console.log("Refresh token read failed", error.message);
        return NextResponse.json({ user: null }, { status: 401 });
      }
    }

    if (!decoded) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    return NextResponse.json({ user });

  } catch (error: any) {
   
    const msg = process.env.NODE_ENV === "production" ? "Unauthorized" : error?.message || "Unauthorized";
    return NextResponse.json({ user: null, error: msg }, { status: 401 });
  }
}