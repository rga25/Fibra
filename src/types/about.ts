import type { SanityImage } from './sanity';

export interface AboutPageData {
	_id?: string;
	title?: string | null;
	heroImage?: SanityImage | null;
	heroAlt?: string | null;
	body?: string | null;
	tagline?: string[] | null;
}
