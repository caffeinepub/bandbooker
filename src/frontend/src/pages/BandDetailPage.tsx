import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetBand } from '../hooks/useQueries';
import { Loader2, ArrowLeft, Calendar, Users, Music } from 'lucide-react';
import { Button } from '../components/ui/button';
import PhotoGallery from '../components/PhotoGallery';

export default function BandDetailPage() {
  const { bandId } = useParams({ from: '/band/$bandId' });
  const navigate = useNavigate();
  const { data: band, isLoading, error } = useGetBand(bandId);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="h-12 w-12 animate-spin text-stage-orange" />
      </div>
    );
  }

  if (error || !band) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <p className="text-destructive text-lg mb-4">Band not found</p>
          <Button onClick={() => navigate({ to: '/' })} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Bands
          </Button>
        </div>
      </div>
    );
  }

  const videoUrl = band.video.getDirectURL();

  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Button onClick={() => navigate({ to: '/' })} variant="ghost" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Bands
        </Button>
      </div>

      {/* Band Header */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/3">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={band.image.getDirectURL()}
                alt={band.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-stage-orange to-stage-red bg-clip-text text-transparent">
              {band.name}
            </h1>
            <p className="text-xl text-muted-foreground mb-6">{band.description}</p>
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
                <Music className="h-5 w-5 text-stage-orange" />
                <span className="text-sm font-medium">Professional Band</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
                <Users className="h-5 w-5 text-stage-orange" />
                <span className="text-sm font-medium">Available for Events</span>
              </div>
            </div>
            <Button
              onClick={() => navigate({ to: '/booking/$bandId', params: { bandId: band.id } })}
              size="lg"
              className="bg-gradient-to-r from-stage-orange to-stage-red hover:from-stage-orange/90 hover:to-stage-red/90 text-white font-semibold px-8"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book This Band
            </Button>
          </div>
        </div>
      </section>

      {/* Video Showreel */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-6">Video Showreel</h2>
        <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black">
          <video
            src={videoUrl}
            controls
            className="w-full h-full"
            poster={band.image.getDirectURL()}
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-6">About {band.name}</h2>
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <p className="text-foreground/90 leading-relaxed whitespace-pre-line">{band.background}</p>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-6">Photo Gallery</h2>
        <PhotoGallery images={band.gallery} />
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-r from-stage-orange/10 to-stage-red/10 rounded-2xl p-8 md:p-12 text-center border border-stage-orange/20">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Book {band.name}?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Fill out our booking form and we'll get back to you with availability and pricing details
          </p>
          <Button
            onClick={() => navigate({ to: '/booking/$bandId', params: { bandId: band.id } })}
            size="lg"
            className="bg-gradient-to-r from-stage-orange to-stage-red hover:from-stage-orange/90 hover:to-stage-red/90 text-white font-semibold px-8"
          >
            <Calendar className="mr-2 h-5 w-5" />
            Book Now
          </Button>
        </div>
      </section>
    </div>
  );
}
