"use server";

import { NextRequest, NextResponse } from "next/server";
import { roast } from "@/lib/ai";

interface SteamGame {
    appid: number;
    name: string;
    playtime_forever: number;
    [key: string]: unknown; // biar fleksibel kalau ada field lain
}

export async function POST(req: NextRequest) {
    const { steamUrl, language } = await req.json();
    const apiKey = process.env.STEAM_API_KEY;

    const languageSafe = ["id", "en", "jp"].includes(language) ? language : "id";

    let steamId: string | null = null;

    const steamIdMatch = steamUrl.match(/(\d{17})/);
    if (steamIdMatch) steamId = steamIdMatch[1];
    else {
        const vanity = steamUrl.match(/steamcommunity\.com\/id\/([^/]+)/)?.[1];
        if (vanity) {
            const vanityData = await fetch(
                `https://api.steampowered.com/ISteamUser/ResolveVanityURL/v1/?key=${apiKey}&vanityurl=${vanity}`
            ).then(r => r.json());
            if (vanityData?.response?.success === 1) steamId = vanityData.response.steamid;
        }
    }
    if (!steamId) return NextResponse.json({ error: "Invalid Steam URL" }, { status: 400 });

    try {
        const profileData = await fetch(
            `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${apiKey}&steamids=${steamId}`
        ).then(r => r.json());
        const playerNickname = profileData?.response?.players?.[0]?.personaname;
        if (!playerNickname) return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    
        const gamesData = await fetch(
            `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?key=${apiKey}&steamid=${steamId}&include_appinfo=true&include_played_free_games=true`
        ).then(r => r.json());
        const games: SteamGame[] = gamesData?.response?.games || [];
        const topGame = games.length > 0 ? games.reduce((max, game) => game.playtime_forever > max.playtime_forever ? game : max) : null;
        
        const roastNickname = await roast(
            `Make a medium text response, funny roast for this Steam nickname, make a jokes if possible in nickname naming community, and show the nickname: "${playerNickname}". 
            Keep it natural, readable, and sarcastic must in ${languageSafe}.
            Relate to common naming nickname jokes if possible.
            Limit to 1 sentence. No weird typos, no stretched letters, add some emoji.`
        );

        const roastTotalGames = await roast(
            `Roast the fact that this player owns ${games.length} games and relating to life achievement, experiences, or many more. 
            Keep it medium length, funny, sarcastic, and readable in ${languageSafe}.
            Limit to 1 sentence. No weird typos, no repeated letters. add some emoji`
        );

        const roastMostPlayed = topGame 
        ? await roast(
            `Roast this most played game show the game name: "${topGame.name}" with ${(topGame.playtime_forever / 60).toFixed(1)} hours. 
            Make it long text, sarcastic, and funny in ${languageSafe}. 
            Relate to common community jokes about the game if possible. 
            Limit to 1 sentence. No weird typos, no stretched letters. add some emoji`
            )
        : "No games played.";

        const roastPlaytime = topGame
        ? await roast(
            `Roast this total playtime show total time in text: ${(topGame.playtime_forever / 60).toFixed(1)} hours on "${topGame.name}". 
            Keep it in medium length text, funny, and sarcastic in must in ${languageSafe}. 
            You can relate it to wasting life, missing a job,wasting in another game, or skipping a degree. 
            Limit to 1 sentence. No weird typos, no stretched letters. add some emoji`
            )
        : "No playtime.";      
        
        return NextResponse.json({
            nickname: roastNickname,
            totalGames: roastTotalGames,
            mostPlayed: roastMostPlayed,
            playtime: roastPlaytime
        });
    } catch (error) {
        console.error("❌ Failed to fetch or roast Steam data:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}