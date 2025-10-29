import * as React from 'react';
import type { People } from '../interfaces/People';
import { getRandomColorWithContrast } from '../lib/utils';
import { BsFillTrashFill } from "react-icons/bs";
import logo from '../assets/react.svg';
import { Draggable } from '@hello-pangea/dnd';
import { useTranslation } from 'react-i18next';

export interface IGroupCardProps {
  groupName: string;
  members: People[];   
}

export function GroupCard({ groupName, members }: IGroupCardProps) {
  const colorRef = React.useRef(getRandomColorWithContrast()); // only generated once
  const labelColor = colorRef.current;
  const { t } = useTranslation();

  return (
    <div className='flex flex-col bg-gray-200 rounded-sm min-w-xs'>
      <div className='px-4 py-2 flex justify-between w-full'>
        <div 
          className='px-2 py-1 rounded-sm' 
          style={{ backgroundColor: labelColor.bg, color: labelColor.text }}>{groupName}</div>
        <div className='flex'>
          <div className='p-2 cursor-pointer'>
            <BsFillTrashFill />
          </div>
          <div className='px-3 py-1 border border-solid border-gray-400 rounded-xs'>
            {members.length ?? 0}
          </div>
        </div>
      </div>
      <div className='px-4'>
        {members.map((member, i) => 
          <Draggable key={member.id.toString()} draggableId={member.id.toString()} index={i}>
            {(provided) => (
              <div
                className='flex justify-between py-1 px-2 bg-white rounded-sm mb-1 cursor-grab'
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
              >
                <div className='flex'>
                  <div className='w-7 mr-2'><img src={logo} /></div>
                  <div>{member.name}</div>
                </div>
                <div>{t('companyName')}</div>
              </div>
            )}
          </Draggable>
        )}
      </div>
      <div className='flex p-4'>
        <div className='cursor-pointer'>+ {t('add')}</div>
      </div>
    </div>
  );
}
