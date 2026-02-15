import imageUrlBuilder from '@sanity/image-url';
import { client } from './sanityClient';

export const urlFor = (source: unknown) => {
	if (!client) {
		throw new Error('Sanity client is not configured. Set PUBLIC_SANITY_PROJECT_ID and PUBLIC_SANITY_DATASET.');
	}
	return imageUrlBuilder(client).image(source);
};
