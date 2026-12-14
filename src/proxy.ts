import { NextResponse, type NextRequest } from "next/server";
import { SITE_UNAVAILABLE } from "@/lib/club";

/** Com o site indisponível, todas as páginas públicas mostram o aviso de /indisponivel. */
export function proxy(request: NextRequest) {
  if (!SITE_UNAVAILABLE) return NextResponse.next();
  return NextResponse.rewrite(new URL("/indisponivel", request.url));
}

export const config = {
  // Fica de fora: a área reservada, a API, o próprio aviso e os ficheiros (imagens, scripts, estilos)
  matcher: ["/((?!login|admin|api|indisponivel|_next|.*\\..*).*)"],
};
