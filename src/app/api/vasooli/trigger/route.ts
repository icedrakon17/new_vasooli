import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { targetPhone, targetName, amount, reason, upiId } = body;

        if (!targetPhone || !targetName || !amount || !reason || !upiId) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const botUrl = process.env.BOT_SERVER_URL;
        if (!botUrl) {
            console.error("BOT_SERVER_URL is not set in environment variables");
            return NextResponse.json(
                { error: "Internal server error: BOT_SERVER_URL not set" },
                { status: 500 }
            );
        }

        // Forward to Bot Server
        const response = await fetch(`${botUrl}/api/trigger-bounty`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                targetPhone,
                targetName,
                amount,
                reason,
                upiId,
            }),
        });

        if (!response.ok) {
            const errorData = await response.text();
            return NextResponse.json(
                { error: "Failed to trigger bounty on Bot server", details: errorData },
                { status: response.status }
            );
        }

        const result = await response.json().catch(() => ({}));
        return NextResponse.json({ success: true, data: result });
    } catch (error: unknown) {
        console.error("Error in trigger API:", error);
        return NextResponse.json(
            { error: "Internal server error", message: error instanceof Error ? error.message : "Unknown error" },
            { status: 500 }
        );
    }
}
