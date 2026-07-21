import { NextResponse } from "next/server"

export const runtime = "nodejs"

export async function POST(request: Request) {
  const apiBase = process.env.UAE7GUARD_API_URL?.replace(/\/$/, "")

  if (!apiBase) {
    return NextResponse.json(
      { error: "Wallet intelligence service is not configured" },
      { status: 503 },
    )
  }

  try {
    const body = await request.text()
    const upstream = await fetch(`${apiBase}/api/wallet/scam-check`, {
      method: "POST",
      headers: {
        "content-type": request.headers.get("content-type") || "application/json",
        accept: "application/json",
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    })

    return new NextResponse(await upstream.text(), {
      status: upstream.status,
      headers: { "content-type": upstream.headers.get("content-type") || "application/json" },
    })
  } catch {
    return NextResponse.json(
      { error: "Wallet intelligence service is temporarily unavailable" },
      { status: 502 },
    )
  }
}
