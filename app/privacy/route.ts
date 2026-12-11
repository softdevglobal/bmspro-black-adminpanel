import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.redirect("https://www.bmspros.com.au/privacy", 307);
}
