import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from 'aws-lambda';
import { randomUUID } from 'crypto';

export const handler = async (event: APIGatewayProxyEventV2): Promise<APIGatewayProxyResultV2> => {
  const body = event.body ? JSON.parse(event.body) : {};
  if (!body.name) {
    return { statusCode: 400, body: JSON.stringify({ error: 'name is required' }) };
  }
  const item = { id: randomUUID(), name: body.name, createdAt: new Date().toISOString() };
  // In a real app, put item in DynamoDB. To keep the template simple, echo back.
  return { statusCode: 201, body: JSON.stringify(item) };
};
