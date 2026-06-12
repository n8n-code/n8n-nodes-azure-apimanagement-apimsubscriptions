import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureApimanagementApimsubscriptions implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Apimanagement Apimsubscriptions',
                name: 'N8nDevAzureApimanagementApimsubscriptions',
                icon: { light: 'file:./azure-apimanagement-apimsubscriptions.png', dark: 'file:./azure-apimanagement-apimsubscriptions.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Use REST APIs to manage Azure API Management Subscription entities.',
                defaults: { name: 'Azure Apimanagement Apimsubscriptions' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureApimanagementApimsubscriptionsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
