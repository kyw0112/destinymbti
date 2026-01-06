
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getIlju } from '@/utils/sajuConverter';
import { ArrowRight } from 'lucide-react';

const MBTI_TYPES = [
    'ISTJ', 'ISFJ', 'INFJ', 'INTJ',
    'ISTP', 'ISFP', 'INFP', 'INTP',
    'ESTP', 'ESFP', 'ENFP', 'ENTP',
    'ESTJ', 'ESFJ', 'ENFJ', 'ENTJ'
];

export default function AnalysisForm() {
    const router = useRouter();
    const [birthdate, setBirthdate] = useState('');
    const [mbti, setMbti] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!birthdate || !mbti) return;

        setLoading(true);
        try {
            const { name: iljuName } = getIlju(birthdate);
            // URL encode components
            const params = new URLSearchParams({
                ilju: iljuName,
                mbti: mbti
            });
            router.push(`/result?${params.toString()}`);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-2">
                <label className="text-neon-blue text-sm font-semibold uppercase tracking-wider">Birthdate</label>
                <input
                    type="date"
                    value={birthdate}
                    onChange={(e) => setBirthdate(e.target.value)}
                    required
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-neon-blue rounded-xl p-4 text-white outline-none transition-colors"
                />
            </div>

            <div className="space-y-2">
                <label className="text-neon-pink text-sm font-semibold uppercase tracking-wider">MBTI</label>
                <div className="relative">
                    <select
                        value={mbti}
                        onChange={(e) => setMbti(e.target.value)}
                        required
                        className="w-full bg-neutral-900 border border-neutral-800 focus:border-neon-pink rounded-xl p-4 text-white outline-none transition-colors appearance-none cursor-pointer"
                    >
                        <option value="" disabled>Select your MBTI</option>
                        {MBTI_TYPES.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                        ▼
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-neon-blue to-neon-pink text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)]"
            >
                {loading ? 'Analyzing...' : 'Analyze Now'}
                {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
            </button>
        </form>
    );
}
