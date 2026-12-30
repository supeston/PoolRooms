import { generateTilePixels, type TileKind } from './tilePixels';

self.onmessage = ({ data }: MessageEvent<TileKind>) => {
  const pixels = generateTilePixels(data);
  self.postMessage(pixels, { transfer: [
    pixels.aData.buffer, pixels.rData.buffer, pixels.normalData.buffer
  ] });
};
