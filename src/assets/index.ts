import { ImageSourcePropType } from 'react-native';

type AssetLoader = () => ImageSourcePropType | number | null;

function safeRequire(path: string): any {
  try {
    // @ts-ignore - dynamic require for assets
    return require(path);
  } catch (e) {
    console.warn(`[ASSETS] Missing: ${path}`);
    return null;
  }
}

export const ASSETS = {
  logo: () => safeRequire('../../assets/logo.jpeg') || safeRequire('../../assets/logo.png'),
  music: () => safeRequire('../../assets/music.mp3'),
  intro: () => null, // placeholder - no intro.mp4 provided
  tutorial: () => safeRequire('../../assets/tutorial-groq.mp4'),
  petIdle: () => safeRequire('../../assets/pet/agiz-qapali.png'),
  petTalk: () => safeRequire('../../assets/pet/agiz-acik.png'),
  sozlerPdf: () => safeRequire('../../assets/sozler.pdf'),
  // SFX
  sfxDogru: () => safeRequire('../../assets/sounds/dogru.ogg'),
  sfxSehv: () => safeRequire('../../assets/sounds/sehv.ogg'),
  sfxHisse: () => safeRequire('../../assets/sounds/hisse-tamam.ogg'),
  sfxKlik: () => null, // placeholder
  sfxFesil: () => safeRequire('../../assets/sounds/hisse-tamam.ogg'),
  sfxStreak: () => null,
  sfxLevel: () => null,
};

export type AssetKey = keyof typeof ASSETS;
