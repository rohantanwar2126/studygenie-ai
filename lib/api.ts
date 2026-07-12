import { NextResponse } from "next/server";
export function error(message: string, status = 400) { return NextResponse.json({ error: message }, { status }); }
export function aiError(e: unknown) { console.error(e); return error(e instanceof Error ? e.message : "The AI service could not process that request. Please retry.", 500); }
