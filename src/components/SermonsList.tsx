"use client";

import { useState, useEffect } from 'react';
import { Play, Calendar, User, Clock, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface Sermon {
  id: string;
  title: string;
  description?: string;
  date: string;
  audioUrl?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  audioLength?: number;
  speaker?: string;
}

export default function SermonsList() {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSermons() {
      try {
        const response = await fetch('/api/sermons');
        if (!response.ok) {
          throw new Error('Failed to fetch sermons');
        }
        const data = await response.json();
        
        // Transform Planning Center data to our format
        const transformedSermons: Sermon[] = (data.sermons || []).map((sermon: any) => ({
          id: sermon.id,
          title: sermon.attributes?.title || 'Untitled',
          description: sermon.attributes?.description,
          date: sermon.attributes?.date,
          audioUrl: sermon.attributes?.audio_url,
          videoUrl: sermon.attributes?.video_url,
          thumbnailUrl: sermon.attributes?.video_thumbnail_url,
          audioLength: sermon.attributes?.audio_length,
          speaker: sermon.speaker?.name,
        }));
        
        setSermons(transformedSermons);
      } catch (err: any) {
        setError(err.message || 'Failed to load sermons');
      } finally {
        setLoading(false);
      }
    }

    fetchSermons();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="mt-4 text-muted-foreground">Loading sermons...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border-2 border-dashed border-primary/30 bg-card/50 p-8 text-center">
        <p className="text-muted-foreground mb-4">{error}</p>
        <p className="text-sm text-muted-foreground">
          Sermons are available at{' '}
          <a
            href="https://gcchurchpa.churchcenter.com/channels/5927"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Church Center
          </a>
        </p>
      </div>
    );
  }

  if (sermons.length === 0) {
    return (
      <div className="rounded-lg border-2 border-dashed border-primary/30 bg-card/50 p-8 text-center">
        <p className="text-muted-foreground mb-4">No sermons available at this time.</p>
        <a
          href="https://gcchurchpa.churchcenter.com/channels/5927"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary hover:underline"
        >
          Visit Church Center <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {sermons.map((sermon) => (
        <div
          key={sermon.id}
          className="group relative flex flex-col md:flex-row gap-6 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/20 overflow-hidden"
        >
          {/* Thumbnail */}
          {sermon.thumbnailUrl && (
            <div className="relative w-full md:w-64 h-48 md:h-full flex-shrink-0 overflow-hidden">
              <Image
                src={sermon.thumbnailUrl}
                alt={sermon.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 256px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {sermon.videoUrl && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Content */}
          <div className="flex-1 p-6 flex flex-col">
            {/* Date and Speaker */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
              {sermon.date && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Date(sermon.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              )}
              {sermon.speaker && (
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  <span>{sermon.speaker}</span>
                </div>
              )}
              {sermon.audioLength && (
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>{Math.floor(sermon.audioLength / 60)} min</span>
                </div>
              )}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-foreground mb-2 font-cinzel">
              {sermon.title}
            </h3>

            {/* Description */}
            {sermon.description && (
              <p className="text-muted-foreground mb-4 line-clamp-3 flex-1">
                {sermon.description}
              </p>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-auto">
              {sermon.audioUrl && (
                <a
                  href={sermon.audioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden bg-gradient-to-r from-primary via-secondary to-primary text-white font-bold rounded-xl px-7 py-3.5 text-lg shadow-xl shadow-primary/30 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-primary/50 hover:-translate-y-1 active:scale-[0.98] before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/25 before:to-white/0 before:translate-x-[-100%] before:transition-transform before:duration-700 hover:before:translate-x-[100%]"
                >
                  <Play className="w-5 h-5 relative z-10 fill-current" />
                  <span className="relative z-10">Listen</span>
                </a>
              )}
              {sermon.videoUrl && (
                <a
                  href={sermon.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden border-2 border-primary bg-white text-primary font-bold rounded-xl px-7 py-3.5 text-lg shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-110 hover:bg-gradient-to-r hover:from-primary hover:via-secondary hover:to-primary hover:text-white hover:shadow-2xl hover:shadow-primary/50 hover:-translate-y-1 active:scale-[0.98]"
                >
                  <Play className="w-5 h-5 relative z-10 fill-current" />
                  <span className="relative z-10">Watch</span>
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

