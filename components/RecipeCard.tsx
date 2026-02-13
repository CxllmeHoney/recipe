import React from 'react';

type RecipeProps = {
  title: string;
  time: string;
  servings: string;
  imageUrl: string;
  onClick: () => void; 
};

export default function RecipeCard({ title, time, servings, imageUrl, onClick }: RecipeProps) {
  return (
    <div 
      onClick={onClick} 
      className="group relative w-72 flex-shrink-0 cursor-pointer overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <div className="h-96 w-full overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
        <h3 className="text-lg font-bold uppercase tracking-wide">{title}</h3>
        <div className="mt-1 flex items-center text-sm text-gray-300">
          <span>{time}</span>
          <span className="mx-2">|</span>
          <span>{servings}</span>
        </div>
      </div>

      <div className="absolute right-2 top-[50%] flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-bold text-red-600 shadow-md">
        {time.split(' ')[0]}
      </div>
    </div>
  );
}