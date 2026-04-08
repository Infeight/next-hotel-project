import { verifyRefreshToken, generateAccessToken } from "@/app/lib/auth";
import User from "@/app/models/user";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {

 const cookieStore = await cookies();   

  const refreshToken = cookieStore.get("refreshToken")?.value;

  if (!refreshToken) throw new Error("No refresh token");

  const decoded: any = verifyRefreshToken(refreshToken);

  const user = await User.findById(decoded.userId);

  if (!user || user.refreshToken !== refreshToken) {
    throw new Error("Invalid refresh token");
  }

  const newAccessToken = generateAccessToken({
    userId: user._id.toString(),
    userName: user.userName,
    email: user.email
  });

  const res = NextResponse.json({ success: true });

  res.cookies.set("accessToken", newAccessToken, {
    httpOnly: true,
    secure: true,
    path: "/",
  });

  return res;
}