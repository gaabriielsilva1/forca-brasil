import React from 'react';

const Skeleton = ({ className }) => {
  return (
    <div className={`animate-pulse bg-gray-200 rounded-sm ${className}`}></div>
  );
};

export const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <Skeleton className="h-56 w-full" />
      <div className="p-5 flex flex-col flex-1 space-y-3">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-10 w-full" />
        <div className="mt-auto pt-4 flex justify-between items-center">
          <Skeleton className="h-8 w-1/4" />
          <Skeleton className="h-10 w-1/3" />
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
