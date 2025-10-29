import * as React from 'react';
import { useTranslation } from 'react-i18next';

export interface ITopBarProps {
  peopleCount: number;
  handleLangChange: (lng: string) => void;
}

export default function TopBar({ peopleCount, handleLangChange }: ITopBarProps) {
  const { t } = useTranslation();

  return (
    <div className='flex px-4 py-2 bg-gray-200 justify-between'>
      <div className='flex'>
        <div className='mr-5'>{t('people')}</div>
        <div className='px-2 border border-solid border-gray-400 rounded-xs'>
          {peopleCount ?? 0}
        </div>
      </div>
      <div>
        <select className='cursor-pointer' onChange={
          (e: React.ChangeEvent<HTMLSelectElement>) => handleLangChange(e.target.value)
          }>
          <option value='en'>EN</option>
          <option value='ua'>UA</option>
        </select>
      </div>
    </div>
  );
}
