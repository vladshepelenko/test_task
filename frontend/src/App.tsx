import React, { useEffect, useState, useRef } from 'react';
import './App.css';
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query';
import { usePeopleStore } from "./store/peopleStore";import type { People } from './interfaces/People';

import { type DropResult } from '@hello-pangea/dnd';
import toast, { Toaster } from 'react-hot-toast';
import TopBar from './components/TopBar';
import { Filters } from './components/Filters';
import { Groups } from './components/Groups';
import Loader from './components/Loader';
import { useTranslation } from 'react-i18next';

const API_URL = import.meta.env.VITE_API_URL;
const LEADER_ROLE_NAME = import.meta.env.VITE_LEADER_ROLE_NAME;


const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <List />
    </QueryClientProvider>
  )
}

function List() {
  const { t, i18n } = useTranslation();
  const [groups, setGroups] = useState<string[]>([]);
  const { peopleList, setPeopleList } = usePeopleStore();
  const [originalPeople, setOriginalPeople] = useState<People[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const hasShownError = useRef(false);

  const { data, isPending, error } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch(API_URL + "/people");
      return res.json();
    },
  });

  useEffect(() => {
    if (error && !hasShownError.current) {
      toast.error(t('failedToFetchUsersMessage'));
      hasShownError.current = true;
    }
  }, [error, t]);

  const handleChangeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const handleTopSearch = (searchString: string) => {
    setSearchTerm(searchString);
  }

  const setDistinctGroups = (peopleList: People[]) => {
    const distinctGroups: string[] = [];
    peopleList.forEach(people => {
      if (distinctGroups.indexOf(people.role) < 0) {
        distinctGroups.push(people.role);
      }
    });
    setGroups(distinctGroups);
  }

  useEffect(() => {
    const delay = setTimeout(() => {
      if (!searchTerm.trim()) {
        // Reset
        setPeopleList(originalPeople);
        setDistinctGroups(originalPeople);
      } else {
        const lower = searchTerm.toLowerCase();
        const filtered = originalPeople.filter(p =>
          p.name.toLowerCase().includes(lower)
        );

        setPeopleList(filtered);
        setDistinctGroups(filtered);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(delay);
  }, [searchTerm, originalPeople, setPeopleList]);

  useEffect(() => {
    if (data) {
      setPeopleList(data);
      setOriginalPeople(data);
      setDistinctGroups(data);
    }
  }, [data, setPeopleList]);

  const handleDrag = async (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination || destination.droppableId === source.droppableId) return;

    if (destination.droppableId === LEADER_ROLE_NAME 
      && peopleList.filter(p => p.role === LEADER_ROLE_NAME).length > 0) {
      toast.error(t('Cant assign more than 1 leader'));
      return;
    }

    const personId = draggableId;
    const newRole = destination.droppableId;

    const updated = peopleList.map(p =>
      p.id.toString() === personId ? { ...p, role: newRole } : p
    );
    setPeopleList(updated);

    try {
      const res = await fetch(API_URL + '/assign', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ person_id: personId, new_role: newRole }),
      });

      if (!res.ok) throw new Error('Failed to update role');
      toast.success(t('Role updated!'));
    } catch (err: any) {
      toast.error(t('Failed to update role'));
      setPeopleList(data);
    }
  };

  return (
    <div className=''>
      <Toaster position="top-right" />
      <TopBar 
        handleLangChange={handleChangeLanguage}
        peopleCount={peopleList.length} 
      />
      <Filters handleTopSearch={handleTopSearch} />
      {
        isPending
        ? <Loader className={'h-150'} />
        : <Groups 
          groups={groups}
          peopleList={peopleList}
          handleDrag={handleDrag}
        />
      }
    </div>
  )
}

export default App
