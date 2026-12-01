import { profile } from './data/profile'

function App() {
  return (
    <main className="min-h-screen bg-[#111317] text-white flex flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold text-amber-400">Hi, I'm {profile.name} 👋</h1>
      <p className="text-xl text-gray-300">{profile.role}</p>
      <a
        href={profile.resume}
        download
        className="bg-amber-400 text-black font-semibold px-6 py-3 rounded-full"
      >
        Download Resume ↓
      </a>
    </main>
  )
}

export default App