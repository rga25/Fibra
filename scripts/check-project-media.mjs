import { createClient } from '@sanity/client';

const projectId = process.env.SANITY_PROJECT_ID || process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || process.env.PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;
const apiVersion = process.env.SANITY_API_VERSION || process.env.PUBLIC_SANITY_API_VERSION || '2024-01-01';
const slug = process.argv[2] || 'vidgis';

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

const query = `*[_type=="project" && slug.current==$slug][0]{
	_id,
	title,
	slug,
	"mediaCount": count(mediaItems),
	mediaItems[0..9]{
		kind,
		sequence,
		pairGroup,
		"hasImage": defined(image.asset),
		videoUrl,
		"imageRef": image.asset->_id
	}
}`;

const data = await client.fetch(query, { slug });
console.log(JSON.stringify(data, null, 2));
