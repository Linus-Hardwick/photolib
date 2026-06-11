/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Photo } from '../types';

export const PHOTOGRAPHER_INFO = {
  name: 'Linus Hardwick',
  title: 'Cinematic & Fine Art Photographer',
  bio: 'A visual storyteller exploring the dialogue between light, raw geometry, and human introspection. Specializing in high-contrast street documentations, majestic remote landscapes, and intimate portraitures with authentic camera rendering.',
  location: 'Based in London, UK — Available Worldwide',
  email: 'linus.hardwick99@gmail.com',
  instagram: '@linus_hardwick',
  twitter: '@linusphotog',
  gear: [
    { category: 'Cameras', items: ['Hasselblad X2D 100C', 'Sony Alpha 7R V', 'Leica M11 Rangefinder'] },
    { category: 'Lenses', items: ['Summilux-M 35mm f/1.4 ASPH', 'FE 24-70mm f/2.8 GM II', 'XCD 38mm f/2.5'] },
    { category: 'Support & Filters', items: ['Gitzo Mountaineer Tripod', 'PolarPro QuartzLine ND Filters', 'Lee Filters System'] }
  ]
};

export const PHOTOS_DATA: Photo[] = [
  // LANDSCAPE
  {
    id: 'ae-ridge',
    title: 'Aetherial Ridge',
    description: 'Captured during a frozen dawn in the heart of the Dolomites. The clouds hung incredibly low, kissing the jagged limestone teeth of the summit, creating a high-contrast division between sky and earth.',
    category: 'Landscape',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b',
    location: 'Seceda, Dolomites, Italy',
    date: 'October 14, 2025',
    aspect: 'landscape',
    exif: {
      camera: 'Sony Alpha 7R V',
      lens: 'FE 24-70mm F2.8 GM II',
      aperture: 'f/8.0',
      shutterSpeed: '1/250s',
      iso: 100,
      focalLength: '35mm'
    }
  },
  {
    id: 'crimson-waves',
    title: 'Crimson Waves',
    description: 'Sinuous orange sand dunes sculpted by high desert winds in Namibia. The razor-sharp shadow line divides intense midday desert heat from cool, geometric shelter.',
    category: 'Landscape',
    url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9',
    location: 'Sossusvlei Desert, Namibia',
    date: 'June 22, 2025',
    aspect: 'portrait',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 38mm F2.5',
      aperture: 'f/5.6',
      shutterSpeed: '1/125s',
      iso: 64,
      focalLength: '38mm'
    }
  },
  {
    id: 'whispering-pines',
    title: 'Whispering Pines',
    description: 'Early morning fog weaving through centuries-old redwood canopy, creating deep shafts of natural side-lit shadows and a sense of absolute silent solitude.',
    category: 'Landscape',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b',
    location: 'Pacific Northwest, USA',
    date: 'September 05, 2025',
    aspect: 'portrait',
    exif: {
      camera: 'Sony Alpha 7R V',
      lens: 'FE 70-200mm F2.8 GM OSS II',
      aperture: 'f/4.0',
      shutterSpeed: '1/100s',
      iso: 400,
      focalLength: '105mm'
    }
  },

  // PORTRAIT
  {
    id: 'sonder',
    title: 'Sonder',
    description: 'An intimate exploration of human stillness. Shot using a single large softbox overhead to replicate classic Vermeer side-lighting, focusing on raw skin texture and quiet grace.',
    category: 'Portrait',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
    location: 'London Studio II, UK',
    date: 'January 18, 2026',
    aspect: 'square',
    exif: {
      camera: 'Canon EOS R5',
      lens: 'RF 85mm F1.2L USM',
      aperture: 'f/1.2',
      shutterSpeed: '1/160s',
      iso: 100,
      focalLength: '85mm'
    }
  },
  {
    id: 'neon-solitude',
    title: 'Neon Solitude',
    description: 'A quiet, introspective portrait reflecting the vibrant, sleepless pulse of Tokyo. Rain droplets on glass refract the ambient billboard light in the background.',
    category: 'Portrait',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9',
    location: 'Shibuya, Tokyo, Japan',
    date: 'November 12, 2025',
    aspect: 'portrait',
    exif: {
      camera: 'Sony Alpha 7R V',
      lens: 'FE 50mm F1.2 GM',
      aperture: 'f/1.2',
      shutterSpeed: '1/200s',
      iso: 800,
      focalLength: '50mm'
    }
  },
  {
    id: 'vagrant-mind',
    title: 'Vagrant Mind',
    description: 'A warm character study captured alongside the retro yellow trams of Lisbon. Golden light highlights the dust motes and creates a cinematic, nostalgic glow.',
    category: 'Portrait',
    url: 'https://images.unsplash.com/photo-1488161628813-04466f872be2',
    location: 'Alfama, Lisbon, Portugal',
    date: 'August 30, 2025',
    aspect: 'landscape',
    exif: {
      camera: 'Leica M11',
      lens: 'Summilux-M 35mm F1.4 ASPH',
      aperture: 'f/1.4',
      shutterSpeed: '1/1200s',
      iso: 64,
      focalLength: '35mm'
    }
  },

  // STREET
  {
    id: 'liquid-metropolis',
    title: 'Liquid Metropolis',
    description: 'A symphony of neon signs bleeding into slick, wet asphalt during a sudden spring cloudburst in Shinjuku. The lone umbrella-carrying pedestrian stabilizes the chaos.',
    category: 'Street',
    url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26',
    location: 'Kabukicho, Tokyo, Japan',
    date: 'April 09, 2025',
    aspect: 'landscape',
    exif: {
      camera: 'Ricoh GR IIIx',
      lens: 'GR Lens 26.1mm (40mm Equiv)',
      aperture: 'f/2.8',
      shutterSpeed: '1/60s',
      iso: 1600,
      focalLength: '40mm'
    }
  },
  {
    id: 'intersection-steam',
    title: 'Manhattan Haze',
    description: 'A classic downtown Manhattan vignette. Pressurized heating steam rises from ancient sewer grates, creating an dramatic, high-contrast silhouette of passing commuters.',
    category: 'Street',
    url: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9',
    location: 'Broadway, New York, USA',
    date: 'February 11, 2026',
    aspect: 'portrait',
    exif: {
      camera: 'Leica Q3',
      lens: 'Summilux 28mm F1.7 ASPH',
      aperture: 'f/1.7',
      shutterSpeed: '1/500s',
      iso: 200,
      focalLength: '28mm'
    }
  },
  {
    id: 'the-daily-flight',
    title: 'The Daily Flight',
    description: 'A cyclist glides effortlessly through the architectural shadows of Florence, captured perfectly within an isolated sliver of late afternoon sun.',
    category: 'Street',
    url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce',
    location: 'Piazza del Duomo, Florence, Italy',
    date: 'May 17, 2025',
    aspect: 'landscape',
    exif: {
      camera: 'Sony Alpha 7R V',
      lens: 'FE 35mm F1.4 GM',
      aperture: 'f/2.0',
      shutterSpeed: '1/800s',
      iso: 100,
      focalLength: '35mm'
    }
  },

  // ARCHITECTURE
  {
    id: 'refractive-ambition',
    title: 'Refractive Ambition',
    description: 'A soaring vertical angle of corporate glass giants towering over the city. Grids of raw steel and moving cloud reflections distort visual structure.',
    category: 'Architecture',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
    location: 'Financial District, Chicago, USA',
    date: 'March 03, 2025',
    aspect: 'portrait',
    exif: {
      camera: 'Fujifilm GFX 100S',
      lens: 'GF 23mm F4 R LM WR',
      aperture: 'f/11.0',
      shutterSpeed: '1/125s',
      iso: 100,
      focalLength: '18mm equiv'
    }
  },
  {
    id: 'minimal-monolith',
    title: 'Minimal Monolith',
    description: 'Soft morning daylight cascading over angled concrete. Shot in an architectural museum, focusing on pure geometric volumes and shadow gradients.',
    category: 'Architecture',
    url: 'https://images.unsplash.com/photo-1554435493-447649083121',
    location: 'Tadao Ando Atrium, Osaka, Japan',
    date: 'November 20, 2025',
    aspect: 'portrait',
    exif: {
      camera: 'Leica M11',
      lens: 'Elmarit-M 28mm F2.8 ASPH',
      aperture: 'f/5.6',
      shutterSpeed: '1/80s',
      iso: 200,
      focalLength: '28mm'
    }
  },
  {
    id: 'geometry-of-light',
    title: 'Symmetry of Steel',
    description: 'Modern angular structural glass patterns casting complex shadow lattices onto an empty museum courtyard floor, highlighting light as an architectural element.',
    category: 'Architecture',
    url: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2',
    location: 'Louvre, Paris, France',
    date: 'July 04, 2025',
    aspect: 'landscape',
    exif: {
      camera: 'Sony Alpha 7R V',
      lens: 'FE 16-35mm F4 G PZ',
      aperture: 'f/8.0',
      shutterSpeed: '1/160s',
      iso: 100,
      focalLength: '20mm'
    }
  }
];
