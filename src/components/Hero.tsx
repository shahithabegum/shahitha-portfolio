import { profile } from '../data/profile'
import photo from '../assets/shahitha.png'

function Hero() {
  return (
    <section id="top" className="relative h-[calc(100vh-60px)] overflow-hidden flex items-center">
      <img
        src={photo}
        alt={profile.name}
        className="absolute right-[10%] bottom-0 h-[80vh]"
      />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <p className="text-gray-400">Hi, I'm</p>
        <div className="flex items-center gap-2">
  <h1 className="typing text-7xl font-bold uppercase text-white">{profile.name}</h1>
  <span className="cursor h-16 w-1.5 bg-amber-400" />
</div>
        <p className="mt-4 max-w-md text-xl text-gray-300">{profile.tagline}</p>

        <div className="mt-6 flex gap-3">
          <a href="#about" className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-black">
            Know more ↓
          </a>
          <a href={profile.resume} download className="rounded-full border border-gray-500 px-6 py-3 font-semibold text-white">
            Download Resume ↓
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero