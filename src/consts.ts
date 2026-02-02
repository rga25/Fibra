// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Astro Blog';
export const SITE_DESCRIPTION = 'Welcome to my website!';

export type Project = {
	title: string;
	slug: string;
	cover: string;
};

export const projects: Project[] = [
	{ title: 'Aware', slug: 'aware', cover: '/Aware/Aware-1.avif' },
	{ title: 'Bamboo Balance', slug: 'bamboobalance', cover: '/Bamboobalance/Bamboobalance-1.avif' },
	{ title: 'Cacaosuyo', slug: 'cacaosuyo', cover: '/Cacaosuyo/Cacaosuyo-1.avif' },
	{ title: 'Dalima', slug: 'dalima', cover: '/Dalima/Dalima-1.avif' },
	{ title: 'Indie Spirit', slug: 'indiespirit', cover: '/Indiespirit/Indiespirit-1.avif' },
	{ title: 'Intipalka', slug: 'intipalka', cover: '/Intipalka/Intipalka-1.avif' },
	{ title: 'Koko9', slug: 'koko9', cover: '/Koko9/Koko9-1.webp' },
	{ title: 'Mom Made', slug: 'mommade', cover: '/Mommade/Mommade-1.avif' },
	{ title: 'Mr Perkins', slug: 'mrperkins', cover: '/Mrperkins/Mrperkins-1.avif' },
	{ title: 'Mrs Andean', slug: 'mrsandean', cover: '/Mrsandean/Mrsandean-1.avif' },
	{ title: 'Pandilla', slug: 'pandilla', cover: '/Pandilla/Pandilla-1.avif' },
	{ title: 'Shushupe', slug: 'shushupe', cover: '/Shushupe/Shushupe-1.avif' },
	{ title: 'Vidgis', slug: 'vidgis', cover: '/Vidgis/Vidgis-1.jpg' },
	{ title: 'Void', slug: 'void', cover: '/Void/Void-1.avif' },
	{ title: 'Yanquiza', slug: 'yanquiza', cover: '/Yanquiza/Yanquiza-1.webp' },
];
