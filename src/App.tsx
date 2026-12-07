import { useEffect, useState } from 'react'
import { Heart, Loader2, RotateCcw, Sparkles, X } from 'lucide-react'
import { Button } from './components/ui/button'

type Pet = {
  id: number
  name: string
  species: string
  breed: string
  age: number
  image: string
}

type PetResponse = {
  pet: Pet
}

const appName = 'PawSwipe'
const tagline = 'Cute pets, zero pressure.'

function App() {
  const [pet, setPet] = useState<Pet | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [likedPets, setLikedPets] = useState<Pet[]>([])

  const fetchPet = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('https://pet.btholt.workers.dev/pets/random')
      if (!response.ok) {
        throw new Error('Could not load a pet right now.')
      }

      const data = (await response.json()) as PetResponse
      setPet(data.pet)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setPet(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void fetchPet()
  }, [])

  const handleDecision = (decision: 'adopt' | 'pass') => {
    if (!pet) {
      return
    }

    if (decision === 'adopt') {
      setLikedPets((current) => [pet, ...current])
    }

    setPet(null)
    void fetchPet()
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#fff7fb_0%,#ffe4ef_45%,#fff_100%)] px-4 py-6 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-pink-100 bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-pink-500">
              {appName}
            </p>
            <h1 className="text-lg font-semibold text-slate-900">{tagline}</h1>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-pink-50 px-3 py-2 text-sm font-medium text-pink-700">
            <Sparkles size={16} />
            {likedPets.length} cute picks
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-4xl border border-pink-100 bg-white p-4 shadow-[0_25px_60px_-25px_rgba(244,114,182,0.45)] sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-pink-500">Swipe deck</p>
                <h2 className="text-2xl font-semibold text-slate-900">Meet your next favorite fluffball</h2>
              </div>
              <Button variant="ghost" size="sm" onClick={() => void fetchPet()}>
                <RotateCcw size={16} />
                Refresh
              </Button>
            </div>

            {loading && (
              <div className="flex min-h-120 flex-col items-center justify-center rounded-3xl border border-dashed border-pink-200 bg-pink-50/70">
                <Loader2 className="mb-3 h-8 w-8 animate-spin text-pink-500" />
                <p className="text-lg font-medium text-slate-700">Finding a sweet companion...</p>
              </div>
            )}

            {error && !loading && (
              <div className="flex min-h-120 flex-col items-center justify-center rounded-3xl border border-pink-200 bg-white p-8 text-center">
                <p className="mb-3 text-xl font-semibold text-slate-900">No pet fetched</p>
                <p className="mb-6 text-slate-600">{error}</p>
                <Button onClick={() => void fetchPet()}>Try again</Button>
              </div>
            )}

            {!loading && pet && !error && (
              <div className="overflow-hidden rounded-[1.75rem] border border-pink-100 bg-slate-950 text-white shadow-xl">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="h-105 w-full object-cover"
                />
                <div className="space-y-3 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-300">
                        {pet.species}
                      </p>
                      <h3 className="text-3xl font-semibold">{pet.name}</h3>
                    </div>
                    <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm">
                      {pet.age} yrs
                    </div>
                  </div>

                  <p className="text-sm text-slate-300">{pet.breed}</p>

                  <div className="flex gap-3 pt-2">
                    <Button
                      variant="secondary"
                      className="flex-1"
                      onClick={() => handleDecision('pass')}
                    >
                      <X size={16} />
                      Pass
                    </Button>
                    <Button className="flex-1" onClick={() => handleDecision('adopt')}>
                      <Heart size={16} />
                      Adopt
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <aside className="rounded-4xl border border-pink-100 bg-white/90 p-5 shadow-sm backdrop-blur">
            <div className="mb-4 flex items-center gap-2 text-pink-500">
              <Heart size={18} />
              <h2 className="text-xl font-semibold text-slate-900">Your shortlist</h2>
            </div>

            {likedPets.length === 0 ? (
              <div className="rounded-[1.25rem] border border-dashed border-pink-200 bg-pink-50/70 p-6 text-sm text-slate-600">
                Swipe right on a pet to build your cutest little shortlist.
              </div>
            ) : (
              <div className="space-y-3">
                {likedPets.map((savedPet) => (
                  <div
                    key={savedPet.id}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3"
                  >
                    <img
                      src={savedPet.image}
                      alt={savedPet.name}
                      className="h-14 w-14 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-slate-900">{savedPet.name}</p>
                      <p className="text-sm text-slate-500">{savedPet.breed}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </section>
      </div>
    </main>
  )
}

export default App
