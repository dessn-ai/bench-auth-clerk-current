import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { sessionFromAuth } from "@/lib/session";

const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return NextResponse.next();
  const clerkAuth = await auth.protect();
  const session = sessionFromAuth(clerkAuth);
  if (!session) return NextResponse.redirect(new URL("/sign-in", req.url));
  return NextResponse.next();
});

export const config = { matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico)).*)", "/(api|trpc)(.*)"] };
