import { Nav } from "@/components/Nav";

const fakeLeaderboard = [
  { name: "Aladin", xp: 1250, wins: 11 },
  { name: "Player", xp: 740, wins: 7 },
  { name: "Mina", xp: 680, wins: 6 },
  { name: "Niko", xp: 520, wins: 5 }
];

export default function FriendsPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-5 py-8">
        <h1 className="text-4xl font-black">Friends & Leaderboard</h1>
        <p className="mt-2 text-slate-300">Kasnije se povezuje sa Supabase bazom i pravim nalozima.</p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06]">
          <table className="w-full text-left">
            <thead className="bg-white/10 text-sm text-slate-300">
              <tr>
                <th className="p-4">Rank</th>
                <th className="p-4">Player</th>
                <th className="p-4">XP</th>
                <th className="p-4">Wins</th>
              </tr>
            </thead>
            <tbody>
              {fakeLeaderboard.map((player, index) => (
                <tr key={player.name} className="border-t border-white/10">
                  <td className="p-4 font-black">#{index + 1}</td>
                  <td className="p-4">{player.name}</td>
                  <td className="p-4">{player.xp}</td>
                  <td className="p-4">{player.wins}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
