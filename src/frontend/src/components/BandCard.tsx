import { Link } from '@tanstack/react-router';
import { Music2 } from 'lucide-react';
import { Band } from '../backend';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useState } from 'react';

interface BandCardProps {
  band: Band;
}

export default function BandCard({ band }: BandCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageUrl = band.image.getDirectURL();

  return (
    <Link to="/band/$bandId" params={{ bandId: band.id }}>
      <Card className="group cursor-pointer overflow-hidden transition-all hover:shadow-xl hover:scale-[1.02] border-border/50">
        <div className="relative aspect-square overflow-hidden bg-muted">
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Music2 className="h-12 w-12 text-muted-foreground/30" />
            </div>
          )}
          <img
            src={imageUrl}
            alt={band.name}
            className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <CardHeader>
          <CardTitle className="text-xl group-hover:text-stage-orange transition-colors">
            {band.name}
          </CardTitle>
          <CardDescription className="line-clamp-2">{band.description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
