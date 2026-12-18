import { NextResponse, type NextRequest } from "next/server";
import { terms } from "@/data/terms";

const published = new Set(terms.map(({ slug }) => "/terms/" + slug));

export const config = { matcher: "/terms/:slug" };

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "");
  if (published.has(path)) return NextResponse.next();

  // 스트리밍 시작 전에 미등록 주소를 공통 404 화면으로 연결한다.
  const missing = request.nextUrl.clone();
  missing.pathname = "/404";
  return NextResponse.rewrite(missing, { status: 404 });
}
