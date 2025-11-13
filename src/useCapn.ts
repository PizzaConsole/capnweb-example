import { newHttpBatchRpcSession } from 'capnweb';

type ApiMessage = { message: string; timestamp: string };
interface MyApi {
  hello(name: string): Promise<ApiMessage>;
}

export function useCapnWeb(apiUrl: string) {
  const api = newHttpBatchRpcSession<MyApi>(
   '/v1/test-rpc',
  );

  const hello = async (name: string) => {
    const result = await api.hello(name);
    return result;
  };

  return { api };
}
