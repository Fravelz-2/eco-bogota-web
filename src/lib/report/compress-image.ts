/** Client-side image compress + size guard for report uploads. */

export const MAX_REPORT_IMAGE_BYTES = 2_000_000;
const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.82;

function canvasToBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number,
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

function readFileAsDataUrl(file: File | Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Compress an image file to JPEG under MAX_REPORT_IMAGE_BYTES.
 * Returns data URL suitable for API imageBase64.
 */
export async function compressReportImage(file: File): Promise<{
  dataUrl: string;
  bytes: number;
}> {
  if (!file.type.startsWith('image/')) {
    throw new Error('El archivo debe ser una imagen');
  }

  const originalUrl = await readFileAsDataUrl(file);
  const img = await loadImage(originalUrl);

  let { width, height } = img;
  const scale = Math.min(1, MAX_DIMENSION / Math.max(width, height));
  width = Math.round(width * scale);
  height = Math.round(height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('No se pudo procesar la imagen');
  }
  ctx.drawImage(img, 0, 0, width, height);

  let quality = JPEG_QUALITY;
  let blob = await canvasToBlob(canvas, 'image/jpeg', quality);
  while (blob && blob.size > MAX_REPORT_IMAGE_BYTES && quality > 0.4) {
    quality -= 0.1;
    blob = await canvasToBlob(canvas, 'image/jpeg', quality);
  }

  if (!blob) {
    throw new Error('No se pudo comprimir la imagen');
  }
  if (blob.size > MAX_REPORT_IMAGE_BYTES) {
    throw new Error('Archivo muy grande (máx. 2MB tras comprimir)');
  }

  const dataUrl = await readFileAsDataUrl(blob);
  return { dataUrl, bytes: blob.size };
}
