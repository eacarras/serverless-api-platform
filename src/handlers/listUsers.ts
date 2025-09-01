import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from 'aws-lambda';

export const handler = async (_event: APIGatewayProxyEventV2): Promise<APIGatewayProxyResultV2> => {
  // In a real app, scan/query DynamoDB. Template returns a static list for now.
  const items = [
    { id: 'u-1', name: 'Andrea', createdAt: new Date().toISOString() },
    { id: 'u-2', name: 'Roberto', createdAt: new Date().toISOString() },
  ];
  return { statusCode: 200, body: JSON.stringify({ items }) };
};
