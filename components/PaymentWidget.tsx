
'use client';

import { useEffect, useRef, useState } from 'react';
import { loadPaymentWidget, PaymentWidgetInstance } from '@tosspayments/payment-widget-sdk';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || 'test_ck_D5GePWvyJnrK0W0k6q8gLzN97Eoq';
const customerKey = 'ANONYMOUS';

interface PaymentWidgetProps {
    amount: number;
    orderName: string;
    ilju: string;
    mbti: string;
}

export default function PaymentWidget({ amount, orderName, ilju, mbti }: PaymentWidgetProps) {
    const paymentWidgetRef = useRef<PaymentWidgetInstance | null>(null);
    const paymentMethodsWidgetRef = useRef<any>(null);

    useEffect(() => {
        (async () => {
            try {
                const paymentWidget = await loadPaymentWidget(clientKey, customerKey);

                const paymentMethodsWidget = paymentWidget.renderPaymentMethods(
                    '#payment-widget',
                    { value: amount },
                    { variantKey: 'DEFAULT' }
                );

                paymentWidget.renderAgreement(
                    '#agreement',
                    { variantKey: 'AGREEMENT' }
                );

                paymentWidgetRef.current = paymentWidget;
                paymentMethodsWidgetRef.current = paymentMethodsWidget;
            } catch (e) {
                console.error("Failed to load payment widget", e);
            }
        })();
    }, [amount]);

    const handlePayment = async () => {
        const paymentWidget = paymentWidgetRef.current;
        if (!paymentWidget) return;

        try {
            await paymentWidget.requestPayment({
                orderId: crypto.randomUUID(),
                orderName: orderName,
                successUrl: `${window.location.origin}/result?ilju=${encodeURIComponent(ilju)}&mbti=${encodeURIComponent(mbti)}`,
                failUrl: `${window.location.origin}/result/fail`,
                customerEmail: 'customer@example.com',
                customerName: 'Destiny User',
            });
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="w-full bg-neutral-900/50 p-6 rounded-2xl border border-neutral-800">
            <div id="payment-widget" className="w-full" />
            <div id="agreement" className="w-full" />
            <button
                onClick={handlePayment}
                className="w-full mt-6 bg-gradient-to-r from-neon-green to-emerald-500 text-black font-bold py-4 rounded-xl hover:opacity-90 transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.5)]"
            >
                Unlock Full Report ({amount.toLocaleString()} KRW)
            </button>
        </div>
    );
}
