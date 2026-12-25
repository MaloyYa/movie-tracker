import { LucideIcon } from 'lucide-react/types';

export interface FilmDetailItemProps {
  icon: LucideIcon;
  title: string;
  subtitle: string | number;
}
export default function FilmDetailItem({
  icon: Icon,
  subtitle,
  title
}: FilmDetailItemProps) {
  return (
    <div className='flex gap-4 items-center text-(--muted)'>
      <Icon />
      <div>
        <h4 className=''>{title}</h4>
        <p className='text-(--foreground)'>{subtitle}</p>
      </div>
    </div>
  );
}
