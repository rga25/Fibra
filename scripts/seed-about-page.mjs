import { readFile } from 'node:fs/promises';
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

const aboutImagePath = path.join(process.cwd(), 'public', 'Aboutus.avif');

async function uploadImageAsset(filePath) {
	const fileBuffer = await readFile(filePath);
	const fileName = path.basename(filePath);
	const asset = await client.assets.upload('image', fileBuffer, { filename: fileName });
	return asset._id;
}

const buildImageValue = (assetId) => ({
	_type: 'image',
	asset: { _type: 'reference', _ref: assetId },
});

try {
	const assetId = await uploadImageAsset(aboutImagePath);

	await client.createOrReplace({
		_id: 'aboutPage.main',
		_type: 'aboutPage',
		title: 'About us',
		heroImage: buildImageValue(assetId),
		heroAlt: 'Fibra studio work',
		body: `Fibra is what we're made of - the invisible thread that defines us. We bring each brand's essence to life, giving it personality that goes beyond the senses - sparking emotions, shifting perspectives, transforming its world. Fibra deeply understands a brand's reason for being, feels its urgency to exist, and creates it to move everyone who experiences it.`,
		tagline: ['Latin design', 'with heart'],
	});

	console.log(`Done. Seeded aboutPage.main in ${projectId}/${dataset}.`);
} catch (error) {
	const message =
		error && typeof error === 'object' && 'message' in error
			? String(error.message)
			: 'Unknown error';
	console.error(`Seed failed: ${message}`);
	process.exit(1);
}
