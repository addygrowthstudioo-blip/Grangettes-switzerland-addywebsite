import { assetUrl } from './assetUrl';
// Celebration sounds: soft chime when a product is added, sparkle when a bag reward unlocks.
import chimeAsset from './media/cart_chime.mp3.asset.json';
import sparkleAsset from './media/milestone_sparkle.mp3.asset.json';

const KEY = 'grangettes-sound-on';
let chime: HTMLAudioElement | null = null;
let sparkle: HTMLAudioElement | null = null;

export function isSoundOn(): boolean {
  if (typeof window === 'undefined') return true;
  return localStorage.getItem(KEY) !== 'off';
}
export function setSoundOn(on: boolean) {
  localStorage.setItem(KEY, on ? 'on' : 'off');
}

function play(kind: 'chime' | 'sparkle') {
  if (typeof window === 'undefined' || !isSoundOn()) return;
  if (!chime) { chime = new Audio(assetUrl(chimeAsset.url)); chime.volume = 0.5; }
  if (!sparkle) { sparkle = new Audio(assetUrl(sparkleAsset.url)); sparkle.volume = 0.6; }
  const a = kind === 'chime' ? chime : sparkle;
  if (kind === 'sparkle') chime.pause();
  a.currentTime = 0;
  a.play().catch(() => {});
}
export const playAddChime = () => play('chime');
export const playMilestoneSparkle = () => play('sparkle');
