import WelcomePanel from "./components/WelcomePanel"
import AuthForm from "./components/AuthForm"
import { useState } from "react";

export default function Auth () {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <section className="relative min-h-screen overflow-hidden bg-[#0B0F17] flex items-center justify-center p-6">
            {/* Background GIF */}
            <video
                className="absolute inset-0 h-full w-full object-cover"
                src="/videos/auth-bg.mp4"
                autoPlay
                loop
                muted
                playsInline
                aria-hidden="true"
            />

            {/* Darkens the GIF so the card stands out */}
            <div className="absolute inset-0 bg-[#0B0F17]/30" />

            {/* Login card, above both */}
            <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl border border-[#222938] bg-[#121722]/90 shadow-2xl grid lg:grid-cols-2">
                <WelcomePanel isLogin={isLogin} />
                <AuthForm isLogin={isLogin} setIsLogin={setIsLogin} />
            </div>
        </section>
    );
}