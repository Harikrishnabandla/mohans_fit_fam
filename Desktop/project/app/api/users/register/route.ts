import { NextResponse } from "next/server";
import {DBLink} from "@/lib/db";
// import User from "@/models/User";

export async function POST(req: Request) {
  await DBLink();

  // const body = await req.json();
  // const { name, email, password } = body;

//   const existingUser = await User.findOne({ email });
//   if (existingUser) {
//     return NextResponse.json({ error: "User already exists" }, { status: 400 });
//   }

//   const newUser = new User({ name, email, password });
//   await newUser.save();

  return NextResponse.json({ message: "User registered successfully" }, { status: 201 });
}
