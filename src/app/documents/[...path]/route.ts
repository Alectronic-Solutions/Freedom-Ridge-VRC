import { documentFile, documentPaths } from '@/lib/documents';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return documentPaths.map((path) => ({ path: path.replace('/documents/', '').split('/') }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const file = documentFile(`/documents/${(await params).path.join('/')}`);
  return new Response(file, { headers: { 'Content-Type': 'application/pdf' } });
}
