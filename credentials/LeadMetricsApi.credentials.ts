import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class LeadMetricsApi implements ICredentialType {
	name = 'leadMetricsApi';
	displayName = 'LeadMetrics API';
	documentationUrl = 'https://lead-metrics.com';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-KEY': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://lead-api.lead-metrics.com',
			url: '/v1/zapier/info',
			method: 'GET',
		},
	};
}
