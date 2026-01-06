
import { supabase } from '@/lib/supabaseClient';
import PaymentWidget from '@/components/PaymentWidget';
import { Lock, Unlock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface ResultPageProps {
    searchParams: {
        ilju?: string;
        mbti?: string;
        paymentKey?: string;
        orderId?: string;
        amount?: string;
    };
}

export default async function ResultPage({ searchParams }: ResultPageProps) {
    // Awaiting searchParams in Next.js 15+ is potential requirement, but in 14 it's sync usually or async. 
    // Next 14 App Router, props are types as is. But let's assume async access is safe or standard.
    const { ilju, mbti, paymentKey } = searchParams;

    if (!ilju || !mbti) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <p className="text-red-500">Missing parameters.</p>
            </div>
        );
    }

    const isPaid = !!paymentKey;

    const { data: fortune, error } = await supabase
        .from('fortune_master')
        .select('analysis_data')
        .eq('ilju', ilju)
        .eq('mbti', mbti)
        .single();

    if (error || !fortune) {
        return (
            <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 space-y-6">
                <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl">🔮</span>
                </div>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-500">
                    Fate Not Found
                </h1>
                <p className="text-neutral-400 max-w-md text-center">
                    The stars are silent for <strong>{ilju}</strong> and <strong>{mbti}</strong>.
                    <br />(This is a demo. Run the seed script to add data for '갑자' + 'ENTJ')
                </p>
                <Link href="/" className="text-neon-blue hover:underline">Try Another Date</Link>
            </div>
        );
    }

    const data = fortune.analysis_data;

    // Render
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-neon-pink selection:text-white">
            <div className="max-w-2xl mx-auto p-6 md:py-12">
                <Link href="/" className="inline-flex items-center text-neutral-500 hover:text-white mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Link>

                {/* Header */}
                <div className="space-y-4 mb-8">
                    <div className="inline-block px-3 py-1 bg-neutral-900 rounded-full text-xs font-mono text-neon-purple border border-neutral-800">
                        {ilju} × {mbti}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-neutral-500">
                        {data.title}
                    </h1>
                </div>

                {/* Free Content (Summary) */}
                <div className="prose prose-invert prose-lg mb-12">
                    <p className="text-neutral-300 leading-relaxed font-light text-xl">
                        {data.summary}
                    </p>
                </div>

                {/* Paid Content */}
                {!isPaid ? (
                    <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/30">
                        {/* Blurred Overlay */}
                        <div className="absolute inset-0 z-10 backdrop-blur-md bg-black/60 flex flex-col items-center justify-center p-6 text-center">
                            <Lock className="w-12 h-12 text-neon-pink mb-4" />
                            <h3 className="text-2xl font-bold text-white mb-2">Detailed Analysis Locked</h3>
                            <p className="text-neutral-400 mb-6 max-w-sm">
                                Unlock deep insights into your Love Style, Wealth Luck, and Actionable Solutions.
                            </p>
                            <div className="w-full max-w-sm">
                                <PaymentWidget
                                    amount={39000}
                                    orderName={`${ilju} x ${mbti} Full Report`}
                                    ilju={ilju}
                                    mbti={mbti}
                                />
                            </div>
                        </div>

                        {/* Fake Content Behind Blur */}
                        <div className="p-8 space-y-8 opacity-20 pointer-events-none select-none">
                            <Section title="Love Style" content="Your love style is..." />
                            <Section title="Wealth Luck" content="You will make money by..." />
                            <Section title="Solution" content="Do this to succeed..." />
                        </div>
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
                        <div className="bg-gradient-to-b from-neon-green/10 to-transparent p-1 rounded-2xl border border-neon-green/20">
                            <div className="bg-neutral-950/80 rounded-xl p-6">
                                <div className="flex items-center gap-3 mb-4 text-neon-green">
                                    <Unlock className="w-5 h-5" />
                                    <h3 className="text-sm font-bold uppercase tracking-wider">Premium Report</h3>
                                </div>
                                <Section title="Love Compatibility" content={data.love_style} icon="❤️" />
                                <div className="my-8 h-px bg-neutral-800" />
                                <Section title="Wealth & Success" content={data.wealth_luck} icon="💰" />
                                <div className="my-8 h-px bg-neutral-800" />
                                <Section title="Your Solution" content={data.solution} icon="✨" />
                            </div>
                        </div>

                        <div className="text-center pt-8">
                            <p className="text-neutral-500 text-sm">Thank you for your purchase.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function Section({ title, content, icon }: { title: string; content: string; icon?: string }) {
    return (
        <section className="space-y-3">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                {icon} {title}
            </h2>
            <p className="text-neutral-300 leading-relaxed">
                {content}
            </p>
        </section>
    );
}
