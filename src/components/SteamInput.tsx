"use client";

import { useState } from "react";
import { Input } from "./ui/input";
import { FireExtinguisherIcon } from "lucide-react";

export interface RoastResponse {
    nickname: string;
    totalGames: number;
    mostPlayed: string;
    playtime: number;
}

type SteamInputProps = {
    onRoast: (data: RoastResponse | null) => void;
    language?: "id" | "en" | "jp";
};

const labels: Record<"id" | "en" | "jp", { placeholder: string; button: string }> = {
    id: { placeholder: "Steam URL", button: "Roast Steam Saya" },
    en: { placeholder: "Steam URL", button: "Roast My Steam" },
    jp: { placeholder: "SteamのURL", button: "Steamをロースト" },
};

export default function SteamInput({ onRoast, language = "id" }: SteamInputProps) {
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        const steamUrl = formData.get("steamUrl") as string;
        const lang = formData.get("language") as string;

        try {
            const res = await fetch("/api/roast", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ steamUrl, language: lang })
            });

            const data = await res.json();
            onRoast(data);
        } catch (err) {
            console.error(err);
            onRoast(null);
        } finally {
            setLoading(false);
        }
    };

    const currentLabel = labels[language];

    return (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-col lg:flex-row gap-6">
            <Input
                name="steamUrl"
                type="text"
                placeholder={currentLabel.placeholder}
                required
                className="h-11 w-64 px-4 py-3 border-2 border-dashed border-red-500 
                    focus:outline-none focus:ring-2 focus:ring-orange-400 bg-stone-100
                    text-gray-800 placeholder-gray-400"
            />

            <select
                name="language"
                className="h-11 px-3 border border-gray-300 rounded-xl 
                    focus:outline-none focus:ring-2 focus:ring-orange-400 
                    text-gray-800 bg-white"
                defaultValue={language}
            >
                <option value="id">Bahasa Indonesia</option>
                <option value="en">English</option>
                <option value="jp">日本語</option>
            </select>

            <button
                type="submit"
                className="flex justify-center items-center h-11 px-6 cursor-pointer bg-gradient-to-r from-orange-400 to-red-500 
                    text-white font-bold rounded-xl shadow-md hover:scale-105 transition"
            >
                {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                    currentLabel.button
                )}
            </button>
        </form>
    );
}