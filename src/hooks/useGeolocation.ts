import { useState, useEffect } from 'react';

interface GeolocationData {
  latitude: number;
  longitude: number;
  city?: string;
  state?: string;
  country?: string;
  countryCode?: string;
}

interface UseGeolocationReturn {
  location: GeolocationData | null;
  loading: boolean;
  error: string | null;
  requestLocation: () => void;
  detectLocationString: () => string;
}

export const useGeolocation = (): UseGeolocationReturn => {
  const [location, setLocation] = useState<GeolocationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reverseGeocode = async (lat: number, lon: number): Promise<GeolocationData> => {
    try {
      // Use a free reverse geocoding service
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
      );
      
      if (!response.ok) {
        throw new Error('Reverse geocoding failed');
      }
      
      const data = await response.json();
      
      return {
        latitude: lat,
        longitude: lon,
        city: data.city || data.locality || 'Unknown',
        state: data.principalSubdivision || data.region || '',
        country: data.countryName || 'Unknown',
        countryCode: data.countryCode || ''
      };
    } catch (error) {
      console.warn('Reverse geocoding failed, using coordinates only:', error);
      
      // Fallback: Determine country/region from coordinates
      let country = 'Unknown';
      let countryCode = '';
      let city = 'Unknown';
      let state = '';
      
      // US coordinates (rough bounds)
      if (lat >= 24.396308 && lat <= 49.384358 && lon >= -125.0 && lon <= -66.93457) {
        country = 'United States';
        countryCode = 'US';
        city = lat > 40 ? (lon < -100 ? 'Denver, CO' : 'New York, NY') : 
               lat > 32 ? (lon < -100 ? 'Austin, TX' : 'Atlanta, GA') :
               'Miami, FL';
        state = city.split(', ')[1] || '';
      }
      // India coordinates (rough bounds)  
      else if (lat >= 8.4 && lat <= 37.6 && lon >= 68.7 && lon <= 97.25) {
        country = 'India';
        countryCode = 'IN';
        city = lat > 28 ? 'Delhi' :
               lat > 19 ? (lon > 77 ? 'Hyderabad' : 'Mumbai') :
               'Bangalore';
        state = city === 'Bangalore' ? 'Karnataka' : 
                city === 'Mumbai' ? 'Maharashtra' :
                city === 'Delhi' ? 'Delhi' : 'Telangana';
      }
      // UK coordinates
      else if (lat >= 49.9 && lat <= 58.7 && lon >= -8.0 && lon <= 1.8) {
        country = 'United Kingdom';
        countryCode = 'GB';
        city = 'London';
        state = 'England';
      }
      // Canada coordinates
      else if (lat >= 41.7 && lat <= 83.1 && lon >= -141.0 && lon <= -52.6) {
        country = 'Canada';
        countryCode = 'CA';
        city = lon < -100 ? 'Vancouver, BC' : 'Toronto, ON';
        state = city.split(', ')[1] || '';
      }
      
      return {
        latitude: lat,
        longitude: lon,
        city,
        state,
        country,
        countryCode
      };
    }
  };

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          console.log(`🌍 Detected coordinates: ${latitude}, ${longitude}`);
          
          const locationData = await reverseGeocode(latitude, longitude);
          console.log('📍 Detected location:', locationData);
          
          setLocation(locationData);
          
          // Store in localStorage for future use
          localStorage.setItem('userLocation', JSON.stringify(locationData));
        } catch (error) {
          console.error('Error getting location details:', error);
          setError('Failed to get location details');
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        let errorMessage = 'Location detection failed';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out';
            break;
        }
        
        setError(errorMessage);
        setLoading(false);
      },
      {
        timeout: 10000, // 10 seconds
        maximumAge: 600000, // 10 minutes
        enableHighAccuracy: false // Use network-based location for faster results
      }
    );
  };

  const detectLocationString = (): string => {
    if (location) {
      const parts = [location.city, location.state, location.country].filter(Boolean);
      return parts.join(', ');
    }
    return '';
  };

  // Auto-load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('userLocation');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Check if saved location is recent (within 24 hours)
        const savedTime = localStorage.getItem('userLocationTime');
        if (savedTime && (Date.now() - parseInt(savedTime)) < 24 * 60 * 60 * 1000) {
          console.log('📍 Using saved location:', parsed);
          setLocation(parsed);
          return;
        }
      } catch (error) {
        console.warn('Failed to parse saved location:', error);
      }
    }
    
    // Auto-request location if not available
    requestLocation();
  }, []);

  // Save timestamp when location is set
  useEffect(() => {
    if (location) {
      localStorage.setItem('userLocationTime', Date.now().toString());
    }
  }, [location]);

  return {
    location,
    loading,
    error,
    requestLocation,
    detectLocationString
  };
};