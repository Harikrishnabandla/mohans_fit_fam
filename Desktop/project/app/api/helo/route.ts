import { NextResponse } from "next/server";
import { DBLink } from "@/lib/db";

export async function POST() {
  await DBLink();
  return NextResponse.json(
    { message: "User registered successfully" },
    { status: 201 }
  );
}

export async function GET() {
  await DBLink();
  return NextResponse.json(
    { message: "Hello from GET" },
    { status: 200 }
  );
}