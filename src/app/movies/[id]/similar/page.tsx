interface SimilarPageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function SimilarPage({ params }: SimilarPageProps) {
  const { id } = await params;
  return <div className='flex-1 bg-emerald-500'>Id similar page: {id}</div>;
}
