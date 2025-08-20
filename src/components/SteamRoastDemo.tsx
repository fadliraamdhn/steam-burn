import type { SteamRoastParts } from "@/type/roastProps";

export default function SteamRoast({ data }: { data: SteamRoastParts }) {
    return (
        <div className="mt-6 p-6 bg-white border-2 border-dashed border-yellow-500 space-y-6 max-w-xl mx-auto">
            <div>
                <h3 className="font-medium bg-gradient-to-r from-orange-400 to-yellow-300 text-white py-2 border-2 border-dashed border-yellow-200 mb-2">
                    Profile Nickname:
                </h3>
                <p className="italic text-red-500 text-justify">{data.nickname ?? "No nickname"}</p>
            </div>
            <div>
                <h3 className="font-medium bg-gradient-to-r from-orange-400 to-yellow-300 text-white py-2 border-2 border-dashed border-yellow-200 mb-2">
                    Total Games:
                </h3>
                <p className="italic text-red-500 text-justify">{data.totalGames ?? "No data"}</p>
            </div>
            <div>
                <h3 className="font-medium bg-gradient-to-r from-orange-400 to-yellow-300 text-white py-2 border-2 border-dashed border-yellow-200 mb-2">
                    Most Played Game:
                </h3>
                <p className="italic text-red-500 text-justify">{data.mostPlayed ?? "No data"}</p>
            </div>
            <div>
                <h3 className="font-medium bg-gradient-to-r from-orange-400 to-yellow-300 text-white py-2 border-2 border-dashed border-yellow-200 mb-2">
                    Playtime:
                </h3>
                <p className="italic text-red-500 text-justify">{data.playtime ?? "No data"}</p>
            </div>
        </div>
    );
}
