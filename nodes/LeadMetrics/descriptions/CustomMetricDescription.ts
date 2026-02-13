import type { INodeProperties } from 'n8n-workflow';

export const customMetricOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['customMetric'],
			},
		},
		options: [
			{
				name: 'Add Value',
				value: 'addValue',
				description: 'Add a value to a custom metric',
				action: 'Add a value to a custom metric',
			},
		],
		default: 'addValue',
	},
];

export const customMetricFields: INodeProperties[] = [
	// ── Required: Campaign ──
	{
		displayName: 'Campaign Name or ID',
		name: 'campaignId',
		type: 'options',
		typeOptions: {
			loadOptionsMethod: 'getCampaigns',
		},
		required: true,
		default: '',
		description: 'The campaign to associate the metric with. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		displayOptions: {
			show: {
				resource: ['customMetric'],
				operation: ['addValue'],
			},
		},
	},
	// ── Required: Metric ──
	{
		displayName: 'Metric Name or ID',
		name: 'metricId',
		type: 'options',
		typeOptions: {
			loadOptionsMethod: 'getMetrics',
		},
		required: true,
		default: '',
		description: 'The custom metric to add a value to. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		displayOptions: {
			show: {
				resource: ['customMetric'],
				operation: ['addValue'],
			},
		},
	},
	// ── Required: Value ──
	{
		displayName: 'Value',
		name: 'value',
		type: 'number',
		required: true,
		default: 1,
		description: 'The metric value to add',
		displayOptions: {
			show: {
				resource: ['customMetric'],
				operation: ['addValue'],
			},
		},
	},
	// ── Additional Fields ──
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['customMetric'],
				operation: ['addValue'],
			},
		},
		options: [
			{
				displayName: 'Create Date',
				name: 'createDate',
				type: 'dateTime',
				default: '',
				description: 'Date for the metric value',
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
			},
			{
				displayName: 'LM Session ID',
				name: 'lmSessionId',
				type: 'string',
				default: '',
				description: 'LeadMetrics session identifier',
			},
			{
				displayName: 'Phone Number',
				name: 'phoneNumber',
				type: 'string',
				default: '',
			},
		],
	},
];
