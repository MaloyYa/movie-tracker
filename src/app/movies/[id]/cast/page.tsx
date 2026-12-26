interface CastMoviePageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function CastMoviePage({ params }: CastMoviePageProps) {
  const { id } = await params;
  return <div>Id film: {id}</div>;
}
