"use client"; 
import React, { useState } from 'react';
import RecipeCard from '@/components/RecipeCard';
import { recipes } from '@/data/recipes';

export default function Home() {
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <main 
      className="min-h-screen py-12 px-6 md:px-12 lg:px-24 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ 
        backgroundImage: "url('https://www.transparenttextures.com/patterns/food.png')",
        backgroundColor: "#FDFBF7",
        backgroundBlendMode: "multiply" 
      }}
    >
      <div className="mb-8 relative z-10">
        <h2 className="text-3xl md:text-4xl font-light text-red-800 tracking-wider">
          RECOMMENDED
        </h2>
        <h1 className="text-4xl md:text-5xl italic text-red-800/80 font-serif mt-[-5px]">
          Recipes
        </h1>
      </div>
      <div className="relative z-10">
        <div className="flex gap-6 overflow-x-auto pb-8 pt-4 hide-scroll-bar snap-x snap-mandatory">
          {recipes.map((recipe, index) => (
            <div key={index} className="snap-start">
              <RecipeCard 
                title={recipe.title}
                time={recipe.time}
                servings={recipe.servings}
                imageUrl={recipe.imageUrl}
                onClick={() => setSelectedRecipe(recipe)} 
              />
            </div>
          ))}
        </div>
      </div>

      {selectedRecipe && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity"
          onClick={closeModal} 
        >
          <div 
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-black hover:bg-white shadow-md"
            >
              ✕
            </button>
            <img 
              src={selectedRecipe.imageUrl} 
              alt={selectedRecipe.title} 
              className="h-64 w-full object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold uppercase text-red-800">{selectedRecipe.title}</h2>
              <div className="mb-4 text-sm font-medium text-gray-500">
                ⏱ {selectedRecipe.time} • 🍽 {selectedRecipe.servings}
              </div>
              
              <p className="mb-6 text-gray-700">{selectedRecipe.description}</p>

              <h3 className="mb-2 text-lg font-bold text-gray-800">Ingredients</h3>
              <ul className="list-inside list-disc text-gray-600">
                {selectedRecipe.ingredients.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}