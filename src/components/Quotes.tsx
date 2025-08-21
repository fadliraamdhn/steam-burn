"use client";

import { useEffect, useState } from "react";

type QuoteProps = {
    language?: "id" | "en";
};

type QuoteType = {
    text: string;
    author: string;
};

const quotes: Record<"id" | "en", QuoteType[]> = {
    id: [
        {
            text: "Hidup lo semua isinya game! bangun tidur nge-game, makan sambil nge-game, malam begadang ngejar rank, terus hidup lu kapan bro?",
            author: "Ryu Kintaro",
        },
        {
            text: "Push Rank Yeyeyeye. Maghrib Buka, Sholat, Push Rank. Ngepush Rank dari magrib sampe subuh stroke",
            author: "Dr Tirta",
        },
        {
            text: "Marah lah sama diri sendiri, kenapa lu main game ketika saat masih miskin",
            author: "Timothy Ronald",
        },
    ],
    en: [
        {
            text: "Your life is full of games! Wake up and game, eat while gaming, stay up at night chasing rank, when will you actually live?",
            author: "Ryu Kintaro",
        },
        {
            text: "Push Rank Yeyeyeye. Break fast at Maghrib, Pray, Push Rank. Grinding rank from Maghrib until dawn, get a stroke",
            author: "Dr Tirta",
        },
        {
            text: "Be mad at yourself, why did you play games when you were still poor?",
            author: "Timothy Ronald",
        },
    ],
};

export default function Quote({ language = "id" }: QuoteProps) {
    const [randomQuote, setRandomQuote] = useState<QuoteType | null>(null);

    useEffect(() => {
        const selectedQuotes = quotes[language];
        const q = selectedQuotes[Math.floor(Math.random() * selectedQuotes.length)];
        setRandomQuote(q);
    }, [language]);

    if (!randomQuote) return null; // biar server & client sama2 render kosong dulu

    return (
        <p className="font-quote text-md lg:text-lg max-w-xl text-justify">
            “{randomQuote.text}”{" "}
            <span className="font-bold">- {randomQuote.author}</span>
        </p>
    );
}