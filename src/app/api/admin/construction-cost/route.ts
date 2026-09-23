import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/adminAuth";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

const EDITABLE_FIELDS = new Set(["cost_low", "cost_avg", "cost_high"]);

function requireAdmin(request: Request): boolean {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader.match(new RegExp(`${ADMIN_SESSION_COOKIE}=([^;]+)`));
  return verifyAdminSessionToken(match?.[1]);
}

export async function GET(request: Request) {
  if (!requireAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { data, error } = await getSupabaseAdmin()
      .from("construction_cost")
      .select("id, city, state, cost_low, cost_avg, cost_high, labor_percent, material_percent, last_updated")
      .order("city");

    if (error) {
      console.error("Admin construction-cost GET error:", error);
      return NextResponse.json({ error: "Failed to load data" }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Admin construction-cost GET error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!requireAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, field, value } = await request.json();

    if (typeof id !== "string" || typeof field !== "string" || !EDITABLE_FIELDS.has(field)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const numericValue = Number(value);
    if (!Number.isFinite(numericValue) || numericValue < 0) {
      return NextResponse.json({ error: "Value must be a non-negative number" }, { status: 400 });
    }

    const { error } = await getSupabaseAdmin()
      .from("construction_cost")
      .update({ [field]: numericValue })
      .eq("id", id);

    if (error) {
      console.error("Admin construction-cost PATCH error:", error);
      return NextResponse.json({ error: "Failed to update" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin construction-cost PATCH error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
