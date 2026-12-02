import type { BuiltInIconKey } from './types.js';

export interface SvgIconSpec {
  viewBox: string;
  paths: Array<{
    d: string;
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    fillRule?: 'evenodd' | 'nonzero';
  }>;
  circles?: Array<{
    cx: number;
    cy: number;
    r: number;
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
  }>;
}

/**
 * Crisp geometric vector brand marks and custom-app icons shared across Desktop (DOM SVG)
 * and Mobile (react-native-svg).
 */
export const SERVICE_ICONS: Record<BuiltInIconKey, SvgIconSpec> = {
  youtube: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M21.8 8.001a2.75 2.75 0 0 0-1.94-1.95C18.14 5.6 12 5.6 12 5.6s-6.14 0-7.86.45A2.75 2.75 0 0 0 2.2 8.001C1.75 9.73 1.75 12 1.75 12s0 2.27.45 3.999a2.75 2.75 0 0 0 1.94 1.95C5.86 18.4 12 18.4 12 18.4s6.14 0 7.86-.451a2.75 2.75 0 0 0 1.94-1.95c.45-1.729.45-3.999.45-3.999s0-2.27-.45-3.999ZM10 14.85V9.15L15.2 12 10 14.85Z',
        fill: 'currentColor',
      },
    ],
  },
  twitch: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M4.2 2.5 2.7 6.3V19h4.6v2.5h2.5l2.5-2.5h3.7l5-5V2.5H4.2Zm15.1 10.7-2.8 2.8h-4.6l-2.4 2.4V16H5.8V4.2h13.5v9Z',
        fill: 'currentColor',
      },
      {
        d: 'M15.1 7.2h1.7v4.8h-1.7V7.2Zm-4.6 0h1.7v4.8h-1.7V7.2Z',
        fill: 'currentColor',
      },
    ],
  },
  spotify: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M12 2.25a9.75 9.75 0 1 0 0 19.5 9.75 9.75 0 0 0 0-19.5Zm4.48 14.07a.73.73 0 0 1-1 .24c-2.74-1.67-6.19-2.05-10.25-1.12a.73.73 0 1 1-.33-1.42c4.44-1.01 8.26-.58 11.34 1.3.34.21.45.66.24 1Zm1.19-2.66a.91.91 0 0 1-1.25.3c-3.13-1.93-7.91-2.49-11.61-1.36a.91.91 0 1 1-.53-1.74c4.23-1.28 9.49-.66 13.09 1.55.43.26.56.82.3 1.25Zm.1-2.77c-3.76-2.23-9.96-2.44-13.55-1.35a1.09 1.09 0 0 1-.63-2.09c4.12-1.25 10.97-1.01 15.3 1.56a1.09 1.09 0 1 1-1.12 1.88Z',
        fill: 'currentColor',
      },
    ],
  },
  'youtube-music': {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M12 2.25a9.75 9.75 0 1 0 0 19.5 9.75 9.75 0 0 0 0-19.5Zm0 16.5a6.75 6.75 0 1 1 0-13.5 6.75 6.75 0 0 1 0 13.5Z',
        fill: 'currentColor',
      },
      {
        d: 'M12 6.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4Zm-1.75 7.75V9.45L15 12l-4.75 2.55Z',
        fill: 'currentColor',
      },
    ],
  },
  audible: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M2.2 13.8 12 19.6l9.8-5.8-1.4-1.3L12 17.4l-8.4-4.9-1.4 1.3Z',
        fill: 'currentColor',
      },
      {
        d: 'M5.2 11.4a8.1 8.1 0 0 1 13.6 0l-1.6 1.1a6.2 6.2 0 0 0-10.4 0l-1.6-1.1Z',
        fill: 'currentColor',
      },
      {
        d: 'M8 13.1a4.7 4.7 0 0 1 8 0l-1.6 1a2.8 2.8 0 0 0-4.8 0l-1.6-1Z',
        fill: 'currentColor',
      },
    ],
  },
  globe: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm6.9 8.5h-3.1a14.4 14.4 0 0 0-1.3-5.2A7.53 7.53 0 0 1 18.9 11Zm-6.9 8.5c-1.1-1.3-1.9-3.6-2.1-6.5h4.2c-.2 2.9-1 5.2-2.1 6.5Zm-2.1-8.5c.2-2.9 1-5.2 2.1-6.5 1.1 1.3 1.9 3.6 2.1 6.5H9.9Zm-.4-5.2A14.4 14.4 0 0 0 8.2 11H5.1a7.53 7.53 0 0 1 4.4-5.2ZM5.1 13h3.1a14.4 14.4 0 0 0 1.3 5.2A7.53 7.53 0 0 1 5.1 13Zm9.4 5.2a14.4 14.4 0 0 0 1.3-5.2h3.1a7.53 7.53 0 0 1-4.4 5.2Z',
        fill: 'currentColor',
      },
    ],
  },
  music: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M10 17.5a3 3 0 1 1-2-2.83V6.3l11-2.3v10.5a3 3 0 1 1-2-2.83V7.3l-7 1.47v8.73Z',
        fill: 'currentColor',
      },
    ],
  },
  video: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5v-13Zm5.8 3.2v6.6L15.6 12 9.8 8.7Z',
        fill: 'currentColor',
      },
    ],
  },
  book: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M4.5 4.5A2.5 2.5 0 0 1 7 2h12.5v17.5H7a2.5 2.5 0 0 0-2.5 2.5V4.5Zm2.5 0v13h10.5V4.5H7Z',
        fill: 'currentColor',
      },
    ],
  },
  chat: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M4 4.5A2.5 2.5 0 0 1 6.5 2h11A2.5 2.5 0 0 1 20 4.5v9a2.5 2.5 0 0 1-2.5 2.5H9.8L5 20.2V16H6.5A2.5 2.5 0 0 1 4 13.5v-9Z',
        fill: 'currentColor',
      },
    ],
  },
  stream: {
    viewBox: '0 0 24 24',
    paths: [
      {
        d: 'M12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm-4.9-3.1a7 7 0 0 0 0 9.8l1.4-1.4a5 5 0 0 1 0-7L7.1 7.1Zm9.8 0-1.4 1.4a5 5 0 0 1 0 7l1.4 1.4a7 7 0 0 0 0-9.8ZM4.2 4.2a11 11 0 0 0 0 15.6l1.4-1.4a9 9 0 0 1 0-12.8L4.2 4.2Zm15.6 0-1.4 1.4a9 9 0 0 1 0 12.8l1.4 1.4a11 11 0 0 0 0-15.6Z',
        fill: 'currentColor',
      },
    ],
  },
};

export const CUSTOM_ICON_KEYS: BuiltInIconKey[] = ['globe', 'music', 'video', 'book', 'chat', 'stream'];
