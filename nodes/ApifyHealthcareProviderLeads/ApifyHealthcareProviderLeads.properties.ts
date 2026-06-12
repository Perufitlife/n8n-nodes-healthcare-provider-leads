import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

// Helper functions for parameter extraction


function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	return {
		...defaultInput,
		// Specialty (specialty)
		...getOptionalParam(context, 'specialty', itemIndex),
		// City (city)
		...getOptionalParam(context, 'city', itemIndex),
		// State (2-letter) (state)
		...getOptionalParam(context, 'state', itemIndex),
		// ZIP code (optional) (postalCode)
		...getOptionalParam(context, 'postalCode', itemIndex),
		// Last name (optional) (lastName)
		...getOptionalParam(context, 'lastName', itemIndex),
		// First name (optional) (firstName)
		...getOptionalParam(context, 'firstName', itemIndex),
		// Max providers (maxResults)
		maxResults: context.getNodeParameter('maxResults', itemIndex),
		// Enrich with website emails (enrichEmails)
		enrichEmails: context.getNodeParameter('enrichEmails', itemIndex),
		// Only deliver providers with an email (onlyWithEmail)
		onlyWithEmail: context.getNodeParameter('onlyWithEmail', itemIndex),
		// Max pages per website (maxPagesPerSite)
		maxPagesPerSite: context.getNodeParameter('maxPagesPerSite', itemIndex),
		// Include generic emails (includeGenericEmails)
		includeGenericEmails: context.getNodeParameter('includeGenericEmails', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Specialty",
    "name": "specialty",
    "description": "Provider specialty / type. Plain words work (e.g. 'dentist', 'dermatologist', 'pediatrician', 'chiropractor', 'physical therapist', 'cardiologist'). Mapped automatically to the NPPES taxonomy.",
    "required": false,
    "default": "dentist",
    "type": "string"
  },
  {
    "displayName": "City",
    "name": "city",
    "description": "City to search in (e.g. 'Austin'). Combine with State for best targeting.",
    "required": false,
    "default": "Austin",
    "type": "string"
  },
  {
    "displayName": "State (2-letter)",
    "name": "state",
    "description": "US state abbreviation (e.g. 'TX', 'CA', 'FL', 'NY').",
    "required": false,
    "default": "TX",
    "type": "string"
  },
  {
    "displayName": "ZIP code (optional)",
    "name": "postalCode",
    "description": "Narrow the search to a single ZIP code. Optional — use instead of or with city/state.",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "Last name (optional)",
    "name": "lastName",
    "description": "Search for a specific provider by last name. Optional.",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "First name (optional)",
    "name": "firstName",
    "description": "Search for a specific provider by first name. Optional.",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "Max providers",
    "name": "maxResults",
    "description": "Maximum number of providers to return. NPPES is paginated 200/request behind the scenes.",
    "required": false,
    "default": 100,
    "type": "number",
    "typeOptions": {
      "minValue": 1,
      "maxValue": 1000
    }
  },
  {
    "displayName": "Enrich with website emails",
    "name": "enrichEmails",
    "description": "If enabled, the actor finds each provider's website and extracts emails, extra phones, social profiles and tech stack. Disable to return NPPES data only (cheaper, faster).",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Only deliver providers with an email",
    "name": "onlyWithEmail",
    "description": "If enabled, providers where no email was found are dropped (you are not charged for them). Useful when you only want fully enriched leads.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Max pages per website",
    "name": "maxPagesPerSite",
    "description": "How many pages to check per provider website when looking for emails (homepage, /contact, /about...).",
    "required": false,
    "default": 3,
    "type": "number",
    "typeOptions": {
      "minValue": 1,
      "maxValue": 8
    }
  },
  {
    "displayName": "Include generic emails",
    "name": "includeGenericEmails",
    "description": "Include addresses like info@, hello@, contact@. Disable to keep only personal/role emails.",
    "required": false,
    "default": true,
    "type": "boolean"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];