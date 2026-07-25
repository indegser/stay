import { NextRequest, NextResponse } from "next/server";
import {
  normalizeStaySearchParams,
  searchStays,
} from "@/lib/stays/query";

export function GET(request: NextRequest) {
  const params = normalizeStaySearchParams(request.nextUrl.searchParams);
  return NextResponse.json(searchStays(params));
}
