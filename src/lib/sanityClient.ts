import { createClient } from '@sanity/client';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? process.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET ?? process.env.SANITY_DATASET;
const apiVersion =
	import.meta.env.PUBLIC_SANITY_API_VERSION ?? process.env.SANITY_API_VERSION ?? '2024-01-01';
const token = process.env.SANITY_API_TOKEN ?? import.meta.env.SANITY_API_TOKEN;

export const isSanityConfigured = Boolean(projectId && dataset);

export const client = isSanityConfigured
	? createClient({
			projectId,
			dataset,
			apiVersion,
			useCdn: !token,
			token,
		})
	: null;
