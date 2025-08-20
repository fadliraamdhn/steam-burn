"use client";

import { useEffect, useState } from "react";

const quotes = [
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
];

export default function Quote() {
    const [randomQuote, setRandomQuote] = useState<{ text: string; author: string } | null>(null);

    useEffect(() => {
        const q = quotes[Math.floor(Math.random() * quotes.length)];
        setRandomQuote(q);
    }, []);

    if (!randomQuote) return null; // biar server & client sama2 render kosong dulu

    return (
        <p className="font-quote text-md lg:text-lg max-w-xl text-justify">
        “{randomQuote.text}”{" "}
        <span className="font-bold">- {randomQuote.author}</span>
        </p>
    );
}