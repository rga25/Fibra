// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import { existsSync } from 'node:fs';
import path from 'node:path';

export const SITE_TITLE = 'Astro Blog';
export const SITE_DESCRIPTION = 'Welcome to my website!';

export type Project = {
	title: string;
	slug: string;
	cover: string;
};

export const projects: Project[] = [
	{ title: 'Vidgis', slug: 'vidgis', cover: '/Vidgis/Vidgis-5.gif' },
	{ title: 'Intipalka', slug: 'intipalka', cover: '/Intipalka/Intipalka-4.avif' },
	{ title: 'Mom Made', slug: 'mommade', cover: '/Mommade/Mommade-1.avif' },
	{ title: 'Indie Spirit', slug: 'indiespirit', cover: '/Indiespirit/Indiespirit-2.avif' },
	{ title: 'Void', slug: 'void', cover: '/Void/Void-1.avif' },
	{ title: 'Pandilla', slug: 'pandilla', cover: '/Pandilla/Pandilla-2.avif' },
	{ title: 'Cacaosuyo', slug: 'cacaosuyo', cover: '/Cacaosuyo/Cacaosuyo-1.avif' },
	{ title: 'Yanquiza', slug: 'yanquiza', cover: '/Yanquiza/Yanquiza-3.avif' },
	{ title: 'Mr Perkins', slug: 'mrperkins', cover: '/Mrperkins/Mrperkins-9.avif' },
	{ title: 'Shushupe', slug: 'shushupe', cover: '/Shushupe/Shushupe-5.avif' },
	{ title: 'Aware', slug: 'aware', cover: '/Aware/Aware-1.avif' },
	{ title: 'Bamboo Balance', slug: 'bamboobalance', cover: '/Bamboobalance/Bamboobalance-5.avif' },
	{ title: 'Dalima', slug: 'dalima', cover: '/Dalima/Dalima-1.avif' },
	{ title: 'Koko9', slug: 'koko9', cover: '/Koko9/Koko9-11.avif' },
	{ title: 'Mrs Andean', slug: 'mrsandean', cover: '/Mrsandean/Mrsandean-1.avif' },
];

const missingCovers = projects
	.map((project) => {
		const relativePath = project.cover.startsWith('/')
			? project.cover.slice(1)
			: project.cover;
		const fullPath = path.join(process.cwd(), 'public', relativePath);
		return existsSync(fullPath) ? null : `${project.slug} -> ${project.cover}`;
	})
	.filter((entry): entry is string => Boolean(entry));

if (missingCovers.length > 0) {
	throw new Error(`Missing project cover image(s): ${missingCovers.join(', ')}`);
}
