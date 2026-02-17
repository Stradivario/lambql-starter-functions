import { LambdaContext } from './context';

export default async function (context: LambdaContext) {
  return {
    status: 200,
    body: 'Hello, world!',
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  };
}
