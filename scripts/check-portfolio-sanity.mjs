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

const countQuery = 'count(*[_type=="project" && !(_id in path("drafts.**"))])';
const pageQuery =
	'*[_id=="portfolioPage.main"][0]{title, "projectRefCount": count(projects), projects[0..2]->{_id,title,slug,portfolioColumn,portfolioOrder,cardAspect, "hasCover": defined(coverImage.asset)}}';
const sampleQuery =
	'*[_type=="project" && !(_id in path("drafts.**"))][0..4]{_id,title,slug,portfolioColumn,portfolioOrder,cardAspect, "hasCover": defined(coverImage.asset)}';

const [count, page, sample] = await Promise.all([
	client.fetch(countQuery),
	client.fetch(pageQuery),
	client.fetch(sampleQuery),
]);

console.log(JSON.stringify({ count, page, sample }, null, 2));
