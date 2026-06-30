import React from 'react';

interface TeamMemberProps {
  name: string;
  role: string;
  description?: string;
  imageUrl: string;
}

export function TeamMember({ name, role, description, imageUrl }: TeamMemberProps) {
  return (
    <div className="flex flex-col group h-full">
      <div className="w-full aspect-[3/4] overflow-hidden mb-6">
        <img 
          src={imageUrl} 
          alt={name} 
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div>
        <h4 className="text-3xl font-serif font-normal tracking-wide mb-1 text-white">{name}</h4>
        <p className="text-sm font-medium tracking-wide text-adv-green uppercase mb-4">{role}</p>
        {description && (
          <p className="text-white/70 font-light text-sm leading-relaxed whitespace-pre-line text-pretty">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
