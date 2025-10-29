import * as React from 'react';
import { GroupCard } from './GroupCard';

import { DragDropContext, Droppable, type DropResult } from '@hello-pangea/dnd';
import type { People } from '../interfaces/People';

export interface IGroupsProps {
  groups: string[];
  peopleList: People[];
  handleDrag: (result: DropResult) => void;
}

export function Groups ({ groups, peopleList, handleDrag }: IGroupsProps) {
  return (
    <div>
      <DragDropContext onDragEnd={handleDrag}>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4'>
          {groups.map(group => (
            <Droppable droppableId={group} key={group}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`transition-all duration-200 ${
                    snapshot.isDraggingOver
                      ? 'shadow-xl ring-2 ring-gray-300 bg-gray-100 rounded-sm'
                      : 'bg-gray-200 rounded-sm'
                  }`}
                >
                  <GroupCard
                    groupName={group}
                    members={peopleList.filter(p => p.role === group)}
                  />
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
