import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY! // server-only
);

export async function POST(req: Request) {
    const body = await req.json();

    const { phone, email, industry, business_name, preferred_time } = body;

    const { error } = await supabase.from("demo_requests").insert([
        {
            phone,
            email,
            industry,
            business_name,
            preferred_time,
        },
    ]);

    if (error) {
        return NextResponse.json({ success: false, error }, { status: 500 });
    }

    return NextResponse.json({ success: true });
}
