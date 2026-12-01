import Navbar from './components/Navbar'
import { profile } from './data/profile'

function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-[200vh] bg-[#111317] text-white flex flex-col items-center pt-40 gap-4">
        <h1 className="text-6xl font-bold text-amber-400">Hi, I'm {profile.name} 👋</h1>
        <p className="text-xl text-gray-300">{profile.role}</p>
      </main>
    </>
  )
}

export default App