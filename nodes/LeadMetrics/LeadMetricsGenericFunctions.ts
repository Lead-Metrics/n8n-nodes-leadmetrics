import type {
	IExecuteFunctions,
	ILoadOptionsFunctions,
	IHttpRequestMethods,
	IHttpRequestOptions,
} from 'n8n-workflow';

const BASE_URL = 'https://lead-api.lead-metrics.com';

export async function leadMetricsApiRequest(
	this: IExecuteFunctions | ILoadOptionsFunctions,
	method: IHttpRequestMethods,
	endpoint: string,
	body: object = {},
): Promise<any> {
	const options: IHttpRequestOptions = {
		method,
		url: `${BASE_URL}${endpoint}`,
		json: true,
	};

	if (method !== 'GET') {
		options.body = body;
	}

	return await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadMetricsApi',
		options,
	);
}
