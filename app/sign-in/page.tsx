"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Check, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";


const passwordRequirements = [
    { label: "Të paktën 8 karaktere", test: (p: string) => p.length >= 8 },
    { label: "Një shkronjë e madhe", test: (p: string) => /[A-Z]/.test(p) },
    { label: "Një shkronjë e vogël", test: (p: string) => /[a-z]/.test(p) },
    { label: "Një numër", test: (p: string) => /[0-9]/.test(p) },
    { label: "Një karakter special", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export default function SignIn() {

    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();


    useEffect(() => {
        const checkSession = async () => {
            const session = await authClient.getSession();
            if (session && session.data?.user) {
                router.push("/");
            }
        }
        checkSession();
    }, []);




    const isPasswordValid = passwordRequirements.every((r) => r.test(password));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isLogin) {
                await authClient.signIn.email({
                    email,
                    password,
                }, {
                    onSuccess: () => {
                        router.push("/");
                    },
                    onError: (ctx) => {
                        setError(ctx.error.message);
                    },
                });
            } else {
                if (!isPasswordValid) {
                    setError("Fjalëkalimi nuk i plotëson kërkesat.");
                    setLoading(false);
                    return;
                }
                await authClient.signUp.email({
                    email,
                    password,
                    name,
                    username, // Assuming better-auth supports this extra field or we need to pass it in data
                } as any, {
                    onSuccess: () => {
                        router.push("/");
                    },
                    onError: (ctx) => {
                        setError(ctx.error.message);
                    },
                });
            }
        } catch (err: any) {
            setError(err.message || "Ndodhi një gabim.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100 p-4">
            <div className="w-full max-w-md bg-zinc-900 p-8 rounded-xl border border-zinc-800 shadow-xl">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold mb-2">
                        {isLogin ? "Mirësevini përsëri" : "Krijo llogari"}
                    </h1>
                    <p className="text-zinc-400 text-sm">
                        {isLogin
                            ? "Hyni për të vazhduar te BigBrother (Kycje për të votuar dhe biseduar, nuk ka nevoje per verifikim)"
                            : "Regjistrohuni për të votuar dhe biseduar (Nuk ka nevoje per verifikim)"}
                    </p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm mb-6">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-1">
                                    Emri
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-1">
                                    Përdoruesi (Username)
                                </label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    required
                                />
                            </div>
                        </>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-1">
                            Fjalëkalimi
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600 pr-10"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-300"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {!isLogin && (
                        <div className="space-y-2 bg-zinc-800/50 p-3 rounded-lg border border-zinc-800">
                            <p className="text-xs font-medium text-zinc-400 mb-2">Kërkesat e fjalëkalimit:</p>
                            {passwordRequirements.map((req, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs">
                                    {req.test(password) ? (
                                        <Check size={14} className="text-green-500" />
                                    ) : (
                                        <X size={14} className="text-zinc-500" />
                                    )}
                                    <span
                                        className={
                                            req.test(password) ? "text-green-500" : "text-zinc-500"
                                        }
                                    >
                                        {req.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading || (!isLogin && !isPasswordValid)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Duke procesuar..." : isLogin ? "Hyni" : "Regjistrohu"}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-zinc-400">
                    {isLogin ? "Nuk keni llogari?" : "Keni tashmë llogari?"}{" "}
                    <button
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError("");
                            setPassword("");
                        }}
                        className="text-blue-400 hover:underline font-medium"
                    >
                        {isLogin ? "Regjistrohu" : "Hyni"}
                    </button>
                </div>
            </div>
        </div>
    );
}
