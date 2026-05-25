// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export function middleware(request: NextRequest) {
//   const token = request.cookies.get("gicre_token")?.value;

//   const isAuthPage = request.nextUrl.pathname.startsWith("/login");
//   const isProtected = request.nextUrl.pathname.startsWith("/dashboard");

//   if (!token && isProtected) {
//     return NextResponse.redirect(new URL("/login", request.url));
//   }

//   if (token && isAuthPage) {
//     return NextResponse.redirect(new URL("/dashboard", request.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/dashboard/:path*", "/login"],
// };
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  console.log("🧠 PATH:", request.nextUrl.pathname);
  console.log("🍪 TOKEN:", token);

  if (request.nextUrl.pathname.startsWith("/dashboard") && !token) {
    console.log("❌ NO TOKEN → redirect login");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
