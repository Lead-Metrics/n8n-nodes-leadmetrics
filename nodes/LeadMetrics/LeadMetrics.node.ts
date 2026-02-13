import type {
	IExecuteFunctions,
	ILoadOptionsFunctions,
	INodeExecutionData,
	INodePropertyOptions,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

import { leadMetricsApiRequest } from './LeadMetricsGenericFunctions';

import { leadOperations, leadFields } from './descriptions/LeadDescription';
import { dealOperations, dealFields } from './descriptions/DealDescription';
import { paymentOperations, paymentFields } from './descriptions/PaymentDescription';
import { customMetricOperations, customMetricFields } from './descriptions/CustomMetricDescription';

export class LeadMetrics implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'LeadMetrics',
		name: 'leadMetrics',
		icon: 'file:leadmetrics.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the LeadMetrics API',
		defaults: {
			name: 'LeadMetrics',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'leadMetricsApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Custom Metric', value: 'customMetric' },
					{ name: 'Deal', value: 'deal' },
					{ name: 'Lead', value: 'lead' },
					{ name: 'Payment', value: 'payment' },
				],
				default: 'lead',
			},
			...leadOperations,
			...leadFields,
			...dealOperations,
			...dealFields,
			...paymentOperations,
			...paymentFields,
			...customMetricOperations,
			...customMetricFields,
		],
	};

	methods = {
		loadOptions: {
			async getCampaigns(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				const response = await leadMetricsApiRequest.call(this, 'GET', '/v1/zapier/campaigns');
				const campaigns = Array.isArray(response) ? response : response.data ?? [];
				return campaigns.map((c: { name: string; id: string | number }) => ({
					name: c.name,
					value: c.id,
				}));
			},

			async getMetrics(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				const response = await leadMetricsApiRequest.call(this, 'GET', '/v1/zapier/metric/all');
				const metrics = Array.isArray(response) ? response : response.data ?? [];
				return metrics.map((m: { name: string; id: string | number }) => ({
					name: m.name,
					value: m.id,
				}));
			},
		},
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		const resource = this.getNodeParameter('resource', 0) as string;
		const operation = this.getNodeParameter('operation', 0) as string;

		for (let i = 0; i < items.length; i++) {
			try {
				let endpoint = '';
				let body: Record<string, unknown> = {};

				if (resource === 'lead' && operation === 'create') {
					endpoint = '/v1/zapier/lead';
					body.campaignId = this.getNodeParameter('campaignId', i) as string;
					const additionalFields = this.getNodeParameter('additionalFields', i) as Record<string, unknown>;
					Object.assign(body, additionalFields);
				} else if (resource === 'deal' && operation === 'create') {
					endpoint = '/v1/zapier/deal';
					body.campaignId = this.getNodeParameter('campaignId', i) as string;
					body.currency = this.getNodeParameter('currency', i) as string;
					body.amount = this.getNodeParameter('amount', i) as number;
					body.status = this.getNodeParameter('status', i) as string;
					const additionalFields = this.getNodeParameter('additionalFields', i) as Record<string, unknown>;
					Object.assign(body, additionalFields);
				} else if (resource === 'payment' && operation === 'create') {
					endpoint = '/v1/zapier/payment';
					body.campaignId = this.getNodeParameter('campaignId', i) as string;
					body.amount = this.getNodeParameter('amount', i) as number;
					body.currency = this.getNodeParameter('currency', i) as string;
					const additionalFields = this.getNodeParameter('additionalFields', i) as Record<string, unknown>;
					Object.assign(body, additionalFields);
				} else if (resource === 'customMetric' && operation === 'addValue') {
					endpoint = '/v1/zapier/metric';
					body.campaignId = this.getNodeParameter('campaignId', i) as string;
					body.metricId = this.getNodeParameter('metricId', i) as string;
					body.value = this.getNodeParameter('value', i) as number;
					const additionalFields = this.getNodeParameter('additionalFields', i) as Record<string, unknown>;
					Object.assign(body, additionalFields);
				} else {
					throw new NodeOperationError(
						this.getNode(),
						`Unsupported resource/operation: ${resource}/${operation}`,
						{ itemIndex: i },
					);
				}

				const responseData = await leadMetricsApiRequest.call(this, 'POST', endpoint, body);
				const json = responseData != null && typeof responseData === 'object' && Object.keys(responseData).length > 0
					? responseData
					: { success: true };

				returnData.push({ json });
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: (error as Error).message },
						pairedItem: { item: i },
					});
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}
