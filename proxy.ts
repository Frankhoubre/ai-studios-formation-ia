import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getCategoryBySlug } from "@/lib/categories";

/**
 * Ancien filtre /blog?cat=<slug> : redirection permanente vers la page
 * categorie, qui est la version indexable de la meme liste. /blog reste ainsi
 * une page statique. La redirection vercel.app est geree dans next.config.ts.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/blog") {
    const cat = request.nextUrl.searchParams.get("cat");
    if (cat && getCategoryBySlug(cat)) {
      const target = request.nextUrl.clone();
      target.pathname = `/categories/${cat}`;
      target.search = "";
      return NextResponse.redirect(target, 308);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/blog"],
};
