// utils/exportCard.jsx
import { saveAs } from 'file-saver';
import { toBlob } from 'html-to-image';

/**
 * Converts a DOM node to a PNG blob and triggers a download.
 * @param {HTMLElement} node - The DOM node to convert to a PNG.
 * @param {string} filename - The desired name for the downloaded file.
 */
export const downloadPNG = (node, filename = 'business-card.png') => {
  toBlob(node, { cacheBust: true, pixelRatio: 2 })
    .then((blob) => {
      if (blob) {
        saveAs(blob, filename);
      }
    })
    .catch((error) => {
      console.error('Failed to create PNG blob:', error);
    });
};

/**
 * Serializes an SVG element from the DOM and triggers a download.
 * @param {SVGSVGElement} svgElement - The inline SVG element to download.
 * @param {string} filename - The desired name for the downloaded file.
 */
export const downloadSVG = (svgElement, filename = 'business-card.svg') => {
  if (!svgElement) {
    console.error('SVG element not found for download.');
    return;
  }
  // Serialize the SVG element to a string
  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgElement);

  // Create a blob from the SVG string
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });

  // Trigger the download
  saveAs(blob, filename);
};
