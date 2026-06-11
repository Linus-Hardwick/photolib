/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ExifData {
  camera: string;
  lens: string;
  aperture: string;
  shutterSpeed: string;
  iso: number;
  focalLength: string;
}

export interface Photo {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
  location: string;
  date: string;
  exif: ExifData;
  aspect: 'portrait' | 'landscape' | 'square';
}

export type Category = 'All' | 'Landscape' | 'Portrait' | 'Street' | 'Architecture';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

export interface BookmarkedPhoto {
  id: string;
  bookmarkedAt: string;
}
