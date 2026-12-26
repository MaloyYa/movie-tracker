interface PeoplePageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function PeoplePage({ params }: PeoplePageProps) {
  const { id } = await params;
  return <div className='flex-1 bg-red-600 text-white'>People id: {id}</div>;
}
