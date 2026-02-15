import type { SanityImage, SanitySlug } from './sanity';

export type CardAspect = 'default' | 'medium' | 'wide';
export type MediaKind = 'image' | 'video';

export interface ProjectMediaItem {
	_key?: string;
	kind?: MediaKind | null;
	image?: SanityImage | null;
	videoUrl?: string | null;
	sequence?: number | null;
	pairGroup?: string | null;
}

export interface ProjectData {
	_id?: string;
	title?: string | null;
	slug?: SanitySlug | null;
	coverImage?: SanityImage | null;
	cardAspect?: CardAspect | null;
	portfolioColumn?: number | null;
	portfolioOrder?: number | null;
	mediaItems?: ProjectMediaItem[] | null;
}

export interface PortfolioPageData {
	_id?: string;
	title?: string | null;
	projects?: ProjectData[] | null;
}
