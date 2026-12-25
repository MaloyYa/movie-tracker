import { CalendarDays, Clock4, Globe, Info } from 'lucide-react';
import FilmDetailItem, { FilmDetailItemProps } from './film-details-item';
interface FilmDetailsProps {
  countries: string;
  dateRelease: string;
  status: string;
  runtime: number;
}
export default function FilmDetails({
  countries,
  dateRelease,
  runtime,
  status
}: FilmDetailsProps) {
  const details: FilmDetailItemProps[] = [
    { icon: Globe, title: 'Страна', subtitle: countries }, // <-- Без < />
    { icon: CalendarDays, title: 'Дата выхода', subtitle: dateRelease },
    { icon: Info, title: 'Статус', subtitle: status },
    { icon: Clock4, title: 'Длительность', subtitle: `${runtime} мин.` }
  ];
  return (
    <div className='grid grid-cols-[repeat(2,max-content)] grid-rows-[repeat(2,max-content)] justify-between content-between w-full md:w-3/4 mb-5'>
      {details.map(detailItem => (
        <FilmDetailItem
          key={detailItem.title}
          icon={detailItem.icon}
          title={detailItem.title}
          subtitle={detailItem.subtitle}
        />
      ))}
    </div>
  );
}
