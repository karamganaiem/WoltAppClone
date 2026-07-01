import { BACKEND_URL } from '../config/api';

export const resolveImageUrl = (imageUrl, placeholder = 'https://placehold.co/700x180') => {
  if (!imageUrl) return placeholder;
  if (imageUrl.startsWith('http')) return imageUrl;
  const normalized = imageUrl.replace(/\\/g, '/').replace(/^\/+/, '');
  return `${BACKEND_URL}/${normalized}`;
};
