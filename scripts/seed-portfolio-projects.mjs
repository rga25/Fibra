import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { createClient } from '@sanity/client';

const projectId = process.env.SANITY_PROJECT_ID || process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || process.env.PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;
const apiVersion = process.env.SANITY_API_VERSION || process.env.PUBLIC_SANITY_API_VERSION || '2024-01-01';

if (!projectId || !dataset || !token) {
	throw new Error(
		'Missing env vars. Required: SANITY_PROJECT_ID, SANITY_DATASET, SANITY_API_TOKEN.'
	);
}

const client = createClient({
	projectId,
	dataset,
	token,
	apiVersion,
	useCdn: false,
});

const projects = [
	{ title: 'Vigdis', slug: 'vidgis', cover: '/Vidgis/Vidgis-5.gif' },
	{ title: 'Intipalka', slug: 'intipalka', cover: '/Intipalka/Intipalka-4.avif' },
	{ title: 'Mom Made', slug: 'mommade', cover: '/Mommade/Mommade-1.avif' },
	{ title: 'Indie Spirit', slug: 'indiespirit', cover: '/Indiespirit/Indiespirit-2.avif' },
	{ title: 'Void', slug: 'void', cover: '/Void/Void-1.avif' },
	{ title: 'Pandilla', slug: 'pandilla', cover: '/Pandilla/Pandilla-2.avif' },
	{ title: 'Cacaosuyo', slug: 'cacaosuyo', cover: '/Cacaosuyo/Cacaosuyo-1.avif' },
	{ title: 'Yanquiza', slug: 'yanquiza', cover: '/Yanquiza/Yanquiza-3.avif' },
	{ title: 'Perkins', slug: 'mrperkins', cover: '/Mrperkins/Mrperkins-9.avif' },
	{ title: 'Shushupe', slug: 'shushupe', cover: '/Shushupe/Shushupe-5.avif' },
	{ title: 'Aware', slug: 'aware', cover: '/Aware/Aware-1.avif' },
	{ title: 'Bamboo Balance', slug: 'bamboobalance', cover: '/Bamboobalance/Bamboobalance-5.avif' },
	{ title: 'Dalima', slug: 'dalima', cover: '/Dalima/Dalima-1.avif' },
	{ title: 'Koko 9', slug: 'koko9', cover: '/Koko9/Koko9-11.avif' },
	{ title: 'Mrs.Andean', slug: 'mrsandean', cover: '/Mrsandean/Mrsandean-1.avif' },
];

const columns = [
	['vidgis', 'intipalka', 'mommade', 'indiespirit', 'void'],
	['pandilla', 'cacaosuyo', 'yanquiza', 'mrperkins', 'shushupe'],
	['aware', 'bamboobalance', 'dalima', 'koko9', 'mrsandean'],
];

const aspectBySlug = new Map([
	['vidgis', 'medium'],
	['intipalka', 'medium'],
	['cacaosuyo', 'medium'],
	['yanquiza', 'medium'],
	['aware', 'medium'],
	['koko9', 'medium'],
	['mommade', 'wide'],
	['shushupe', 'wide'],
	['dalima', 'wide'],
]);

const orderBySlug = new Map([
	['vidgis', [1, 2, 3, 4, [5, 6], 7, [8, 9], 10, 11]],
	['aware', [1, 2, 3, [4, 5], 6, [7, 8], [9, 10], [11, 12], 13]],
	['intipalka', [1, [2, 3], 4, 5, [6, 7], 8, 9, 10, [11, 12]]],
	['cacaosuyo', [1, 2, 3, 4, 5, 6, 7]],
	['bamboobalance', [1, 2, [3, 4], [5, 6], 7, 8, 9, 10]],
	['pandilla', [1, [2, 3], 4, [5, 6], 7, 8, 9, 10, [11, 12], 13, 14, [15, 16], 17, 18, 19, 20]],
	['indiespirit', [1, [2, 3], 4, 5, 6, [7, 8], 9]],
	['yanquiza', [1, 2, [3, 4], 5, 6, [7, 8], 9, 10]],
	['dalima', [1, 2, [3, 4], [5, 6], 7, [8, 9], 10, [11, 12], 13]],
	['mrperkins', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]],
	['koko9', [1, 2, [3, 4], 5, [6, 7], 8, 9, 10]],
	['mommade', [1, 2, [3, 4], 5, [6, 7], [8, 9], [10, 11], 12, 13]],
	['void', [1, [2, 3], 4, 5, 6, 7, 8]],
	['shushupe', [1, 2, 3, 4]],
	['mrsandean', [1, [2, 3], 4, 5, 6, [7, 8], 9, 10, 11, 12]],
]);

const positionBySlug = new Map();
columns.forEach((column, columnIndex) => {
	column.forEach((slug, orderIndex) => {
		positionBySlug.set(slug, { portfolioColumn: columnIndex + 1, portfolioOrder: orderIndex + 1 });
	});
});

const imageExts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const videoExts = new Set(['.mp4']);
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
const uploadedAssets = new Map();

const toAbsolutePublicPath = (publicPath) =>
	path.join(process.cwd(), 'public', publicPath.startsWith('/') ? publicPath.slice(1) : publicPath);

const buildImageValue = (assetId) => ({
	_type: 'image',
	asset: { _type: 'reference', _ref: assetId },
});

async function uploadImageAsset(filePath) {
	const cacheKey = `image:${filePath}`;
	const existing = uploadedAssets.get(cacheKey);
	if (existing) return existing;
	const fileBuffer = await readFile(filePath);
	const fileName = path.basename(filePath);
	const asset = await client.assets.upload('image', fileBuffer, { filename: fileName });
	const result = { assetId: asset._id };
	uploadedAssets.set(cacheKey, result);
	return result;
}

async function uploadVideoAsset(filePath) {
	const cacheKey = `file:${filePath}`;
	const existing = uploadedAssets.get(cacheKey);
	if (existing) return existing;
	const fileBuffer = await readFile(filePath);
	const fileName = path.basename(filePath);
	const asset = await client.assets.upload('file', fileBuffer, { filename: fileName });
	const result = { url: asset.url };
	uploadedAssets.set(cacheKey, result);
	return result;
}

function extractNumber(fileName) {
	const match = fileName.match(/-(\d+)\./i);
	return match ? Number(match[1]) : null;
}

async function buildMediaItems(project) {
	const folderName = project.cover.split('/')[1];
	if (!folderName) throw new Error(`Cannot resolve folder from cover: ${project.cover}`);
	const folderPath = path.join(process.cwd(), 'public', folderName);
	const files = (await readdir(folderPath))
		.filter((file) => {
			const ext = path.extname(file).toLowerCase();
			return imageExts.has(ext) || videoExts.has(ext);
		})
		.sort((a, b) => collator.compare(a, b));

	const byNumber = new Map();
	files.forEach((file) => {
		const number = extractNumber(file);
		if (number) byNumber.set(number, file);
	});

	const order = orderBySlug.get(project.slug);
	if (!order) throw new Error(`Missing order mapping for slug "${project.slug}"`);

	const mediaItems = [];
	let sequence = 1;
	let pairIndex = 1;

	for (const item of order) {
		if (Array.isArray(item)) {
			const pairGroup = `pair-${pairIndex}`;
			pairIndex += 1;
			for (const number of item) {
				const file = byNumber.get(number);
				if (!file) throw new Error(`Missing media file for ${project.slug} #${number}`);
				const absolutePath = path.join(folderPath, file);
				const ext = path.extname(file).toLowerCase();
				if (videoExts.has(ext)) {
					const video = await uploadVideoAsset(absolutePath);
					mediaItems.push({
						_key: `${project.slug}-${sequence}`,
						kind: 'video',
						videoUrl: video.url,
						sequence,
						pairGroup,
					});
				} else {
					const image = await uploadImageAsset(absolutePath);
					mediaItems.push({
						_key: `${project.slug}-${sequence}`,
						kind: 'image',
						image: buildImageValue(image.assetId),
						sequence,
						pairGroup,
					});
				}
				sequence += 1;
			}
		} else {
			const file = byNumber.get(item);
			if (!file) throw new Error(`Missing media file for ${project.slug} #${item}`);
			const absolutePath = path.join(folderPath, file);
			const ext = path.extname(file).toLowerCase();
			if (videoExts.has(ext)) {
				const video = await uploadVideoAsset(absolutePath);
				mediaItems.push({
					_key: `${project.slug}-${sequence}`,
					kind: 'video',
					videoUrl: video.url,
					sequence,
				});
			} else {
				const image = await uploadImageAsset(absolutePath);
				mediaItems.push({
					_key: `${project.slug}-${sequence}`,
					kind: 'image',
					image: buildImageValue(image.assetId),
					sequence,
				});
			}
			sequence += 1;
		}
	}

	return mediaItems;
}

const projectRefs = [];

try {
	for (const project of projects) {
		const position = positionBySlug.get(project.slug);
		if (!position) throw new Error(`Missing column/order for slug "${project.slug}"`);
		const coverFilePath = toAbsolutePublicPath(project.cover);
		const coverAsset = await uploadImageAsset(coverFilePath);
		const mediaItems = await buildMediaItems(project);
		const docId = `project.${project.slug}`;

		const doc = {
			_id: docId,
			_type: 'project',
			title: project.title,
			slug: { _type: 'slug', current: project.slug },
			coverImage: buildImageValue(coverAsset.assetId),
			cardAspect: aspectBySlug.get(project.slug) || 'default',
			portfolioColumn: position.portfolioColumn,
			portfolioOrder: position.portfolioOrder,
			mediaItems,
		};

		await client.createOrReplace(doc);
		projectRefs.push({
			_type: 'reference',
			_ref: docId,
			_key: project.slug,
		});
		console.log(`Seeded project: ${project.slug}`);
	}

	await client.createOrReplace({
		_id: 'portfolioPage.main',
		_type: 'portfolioPage',
		title: 'Portafolio',
		projects: projectRefs,
	});

	console.log(`Done. Seeded ${projects.length} projects + portfolioPage.main in ${projectId}/${dataset}.`);
} catch (error) {
	const message =
		error && typeof error === 'object' && 'message' in error
			? String(error.message)
			: 'Unknown error';
	console.error(`Seed failed: ${message}`);
	process.exit(1);
}
