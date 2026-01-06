import AnalysisForm from '@/components/AnalysisForm';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-purple/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-blue/20 rounded-full blur-[100px]" />
      </div>

      <div className="text-center mb-12 space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-blue via-white to-neon-pink tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          Destiny MBTI
        </h1>
        <p className="text-neutral-400 text-lg md:text-xl max-w-lg mx-auto">
          Unlock the secrets of your fate by combining ancient Saju logic with modern MBTI psychology.
        </p>
      </div>

      <AnalysisForm />

      <footer className="mt-20 text-neutral-600 text-sm">
        © {new Date().getFullYear()} Destiny MBTI. All rights reserved.
      </footer>
    </main>
  );
}
