
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { paymentKey, amount, ilju, mbti } = body;

        // 1. Mock Verification
        // In production, you must verify the payment with Toss Payments API using your Secret Key.
        // const encryptedSecretKey = "Basic " + Buffer.from(SECRET_KEY + ":").toString('base64');
        // await fetch(`https://api.tosspayments.com/v1/payments/${paymentKey}`, { headers: { Authorization: encryptedSecretKey } });

        if (!paymentKey) {
            return NextResponse.json({ error: 'Missing payment key' }, { status: 400 });
        }

        // Mock check amount (should match what you requested)
        if (Number(amount) !== 39000) {
            // This is just a mock check
            // return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
        }

        // 2. Fetch Full Data
        const { data, error } = await supabase
            .from('fortune_master')
            .select('analysis_data')
            .eq('ilju', ilju)
            .eq('mbti', mbti)
            .single();

        if (error || !data) {
            return NextResponse.json({ error: 'Fortune data not found' }, { status: 404 });
        }

        // 3. Return Secure Data
        return NextResponse.json(data.analysis_data);

    } catch (e) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
