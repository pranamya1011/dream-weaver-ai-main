import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface LocationData {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface LocationSearchProps {
  onSelectLocation: (location: LocationData) => void;
  onUseCurrentLocation: () => void;
  searchLocation: (query: string) => Promise<LocationData[]>;
  loading: boolean;
}

export const LocationSearch = ({
  onSelectLocation,
  onUseCurrentLocation,
  searchLocation,
  loading,
}: LocationSearchProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationData[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [searching, setSearching] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const debounce = setTimeout(async () => {
      if (query.length >= 2) {
        setSearching(true);
        const locations = await searchLocation(query);
        setResults(locations);
        setShowResults(true);
        setSearching(false);
      } else {
        setResults([]);
        setShowResults(false);
      }
    }, 300);

    return () => clearTimeout(debounce);
  }, [query, searchLocation]);

  const handleSelect = (location: LocationData) => {
    setQuery(`${location.name}, ${location.country}`);
    setShowResults(false);
    onSelectLocation(location);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a city..."
            className="pl-10 bg-card/50 border-border/50 focus:border-primary/50 transition-colors"
          />
          {searching && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground animate-spin" />
          )}
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={onUseCurrentLocation}
          disabled={loading}
          className="border-border/50 hover:border-primary/50 hover:bg-primary/10"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <MapPin className="h-4 w-4" />
          )}
        </Button>
      </div>

      {showResults && results.length > 0 && (
        <div className="absolute z-50 w-full mt-2 glass rounded-lg border border-border/50 overflow-hidden animate-fade-in">
          {results.map((location, index) => (
            <button
              key={`${location.latitude}-${location.longitude}-${index}`}
              onClick={() => handleSelect(location)}
              className="w-full px-4 py-3 text-left hover:bg-primary/10 transition-colors flex items-center gap-2"
            >
              <MapPin className="h-4 w-4 text-primary" />
              <span>
                {location.name}, <span className="text-muted-foreground">{location.country}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
