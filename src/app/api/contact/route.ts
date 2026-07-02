import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const webhook = process.env.SHEET_WEBHOOK_URL || process.env.NEXT_PUBLIC_SHEET_WEBHOOK_URL

        if (!webhook) {
            return NextResponse.json(
                { ok: false, message: 'Webhook URL is not configured.' },
                { status: 500 }
            )
        }

        const response = await fetch(webhook, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        })

        if (!response.ok) {
            const text = await response.text()
            return NextResponse.json(
                { ok: false, message: 'Failed to submit to webhook.', details: text },
                { status: 502 }
            )
        }

        return NextResponse.json({ ok: true })
    } catch (error) {
        return NextResponse.json(
            { ok: false, message: 'Invalid request body.' },
            { status: 400 }
        )
    }
}
