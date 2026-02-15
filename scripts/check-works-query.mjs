import { createClient } from '@sanity/client';

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET || process.env.SANITY_DATASET;
const apiVersion = process.env.PUBLIC_SANITY_API_VERSION || process.env.SANITY_API_VERSION || '2024-01-01';
const token = process.env.SANITY_API_TOKEN;

const client = createClient({
	projectId,
	dataset,
	apiVersion,
	token,
	useCdn: false,
});

const query = `*[_type == "project" && defined(slug.current) && !(_id in path("drafts.**"))]{
	_id,
	title,
	slug,
	coverImage,
	mediaItems[]{
		_key,
		kind,
		image,
		videoUrl,
		sequence,
		pairGroup
	}
}`;

const data = await client.fetch(query);
console.log(
	JSON.stringify(
		{
			count: data?.length ?? 0,
			firstSlug: data?.[0]?.slug?.current ?? null,
			firstMediaCount: data?.[0]?.mediaItems?.length ?? 0,
		},
		null,
		2
	)
);
