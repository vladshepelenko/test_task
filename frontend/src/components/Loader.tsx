import React from 'react';

interface ILoaderProps {
  className: string;
}

export default function Loader({ className }: ILoaderProps) {
  return (
    <div className={'inset-0 flex items-center justify-center bg-white bg-opacity-50 z-10 ' + className}>
      <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};