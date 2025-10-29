import * as React from 'react';
import { BsFillTrashFill, BsGrid3X3, BsGrid, BsSearch } from "react-icons/bs";
import { useTranslation } from 'react-i18next';

export interface IFiltersrops {
  handleTopSearch: (searchString: string) => void;
}

export function Filters({ handleTopSearch }: IFiltersrops) {
  const { t } = useTranslation();
  return (
    <div className='flex justify-between'>
      <div className='flex p-2'>
        <div className='flex cursor-pointer hover:bg-gray-200 rounded-sm px-2 mr-2'>
          <div className='p-2'>
            <BsGrid3X3 />
          </div>
          <div className='p-1'> {t('tableView')}</div>
        </div>
          <div className='flex cursor-pointer bg-gray-200 rounded-sm px-2'>
          <div className='p-2'>
            <BsGrid />
          </div>
          <div className='p-1'> {t('boardView')}</div>
        </div>
      </div>
      <div className="flex items-center p-1 w-full max-w-sm">
        <div className="relative flex-1">
          <BsSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-200" />
          <input
            type="text"
            placeholder={t('search')}
            onChange={(e) => handleTopSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1 border border-gray-300 rounded-md 
            focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
        </div>

        <button className="ml-2 p-2 text-gray-600">
          <BsFillTrashFill size={18} />
        </button>
      </div>
    </div>
  );
}
