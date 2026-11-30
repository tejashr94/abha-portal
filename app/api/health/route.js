// Unit VI: Edge Runtime route handler
export const runtime = 'edge';
export async function GET() {
  return Response.json({ status: 'ok', service: 'abha-portal', runtime: 'edge', time: new Date().toISOString() });
}
