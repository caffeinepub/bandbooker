import { useGetAllBands } from '../hooks/useQueries';
import BandCard from '../components/BandCard';
import { Loader2 } from 'lucide-react';

export default function BandListPage() {
  const { data: bands, isLoading, error } = useGetAllBands();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-banner.dim_1920x600.png"
            alt="Live music performance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Book Live Music for Your Event
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl drop-shadow-md">
            Discover talented bands and musicians for weddings, corporate events, parties, and more
          </p>
        </div>
      </section>

      {/* Bands Grid Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Bands</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse our curated selection of professional musicians and bands
          </p>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-stage-orange" />
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-destructive text-lg">Failed to load bands. Please try again later.</p>
          </div>
        )}

        {bands && bands.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No bands available at the moment.</p>
          </div>
        )}

        {bands && bands.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bands.map((band) => (
              <BandCard key={band.id} band={band} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
