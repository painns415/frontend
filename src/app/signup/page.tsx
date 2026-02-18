"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export default function SignupPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.push("/workspace");
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex flex-col justify-between bg-white p-10 border-r border-slate-200">
                <div className="flex items-center gap-2 font-bold text-xl text-primary">
                    <span>CapPlan AI</span>
                </div>
                <div className="max-w-md">
                    <div className="flex items-center gap-4 mb-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${step >= i
                                        ? "bg-primary text-white border-primary"
                                        : "bg-white text-slate-300 border-slate-300"
                                    }`}>
                                    {step > i ? <Check className="h-4 w-4" /> : i}
                                </div>
                                {i < 3 && <div className={`w-12 h-0.5 mx-2 ${step > i ? "bg-primary" : "bg-slate-200"}`} />}
                            </div>
                        ))}
                    </div>
                    <h1 className="text-3xl font-bold mb-4 text-slate-900">Join industry leaders in healthcare planning.</h1>
                    <p className="text-lg text-slate-500">
                        "CapPlan AI has transformed how we manage our workforce capacity."
                    </p>
                </div>
                <div className="text-sm text-slate-400">
                    © 2024 CapPlan AI Inc.
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex items-center justify-center p-8 bg-slate-50">
                <div className="w-full max-w-sm space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold">Create your account</h2>
                        <p className="text-slate-500">
                            {step === 1 && "Start with your personal details"}
                            {step === 2 && "Tell us about your organization"}
                            {step === 3 && "Invite your team members"}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {step === 1 && (
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">First Name</label>
                                        <input type="text" className="w-full p-2 border rounded-md" defaultValue="Alex" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Last Name</label>
                                        <input type="text" className="w-full p-2 border rounded-md" defaultValue="Morgan" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Email</label>
                                    <input type="email" className="w-full p-2 border rounded-md" defaultValue="alex@hospital.org" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Password</label>
                                    <input type="password" className="w-full p-2 border rounded-md" />
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Company Name</label>
                                    <input type="text" className="w-full p-2 border rounded-md" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">User Category</label>
                                    <select className="w-full p-2 border rounded-md bg-white">
                                        <option>NHS Trust</option>
                                        <option>Private Healthcare</option>
                                        <option>Integrated Care Board</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Address</label>
                                    <textarea className="w-full p-2 border rounded-md" rows={3}></textarea>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-4">
                                <div className="p-4 bg-white border rounded-md space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                                            <Check className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">Alex Morgan (You)</p>
                                            <p className="text-xs text-slate-500">Admin</p>
                                        </div>
                                    </div>
                                    <div className="border-t pt-4">
                                        <p className="text-sm font-medium mb-2">Add Team Member</p>
                                        <input type="email" placeholder="colleague@email.com" className="w-full p-2 border rounded-md mb-2" />
                                        <select className="w-full p-2 border rounded-md bg-white">
                                            <option>Viewer</option>
                                            <option>Admin</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="flex gap-4 pt-4">
                            {step > 1 && (
                                <Button type="button" variant="outline" onClick={handleBack} className="w-full">
                                    <ArrowLeft className="h-4 w-4 mr-2" /> Back
                                </Button>
                            )}
                            {step < 3 ? (
                                <Button type="button" onClick={handleNext} className="w-full">
                                    Next <ArrowRight className="h-4 w-4 ml-2" />
                                </Button>
                            ) : (
                                <Button type="submit" className="w-full">
                                    Complete Setup
                                </Button>
                            )}
                        </div>
                    </form>

                    <div className="text-center text-sm">
                        Already have an account?{" "}
                        <Link href="/login" className="text-primary hover:underline">
                            Sign in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
