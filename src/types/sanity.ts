export interface SanityReference {
	_type: 'reference';
	_ref: string;
}

export interface SanityImage {
	_type?: 'image';
	asset?: SanityReference;
}

export interface SanitySlug {
	current?: string;
}
