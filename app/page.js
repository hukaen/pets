import Link from "next/link";
import { PETS, FILTERS } from "./Pets";

export default async function Home({ searchParams }) {
  const { type } = await searchParams;
  const pets = type ? PETS.filter((pet) => pet.type === type) : PETS;
  return (
    <main className="bg-amber-50 h-screen flex  flex-col items-center">
      <section className="w-[800px] mt-[40px] flex flex-col gap-4">
        <h1 className="text-[32px] font-bold">Amitnii delguur</h1>
        <div className="flex gap-4">
          {FILTERS.map((filter) => (
            <Link
              key={filter.label}
              href={filter.type ? `/?type=${filter.type}` : "/"}
              className={`px-5 py-2 rounded-full drop-shadow-sm ${filter.type ? `${filter.type === type ? "bg-black text-white" : "bg-white text-black"}` : "bg-black text-white"}`}
            >
              {filter.label}
            </Link>
          ))}
        </div>
        <h1 className="text-slate-400">{pets.length} amitan</h1>
        <div className="grid grid-cols-3 w-[800px] gap-4">
          {pets.map((pet) => (
            <div className="p-5 bg-white rounded-xl drop-shadow-sm flex flex-col items-center">
              <h1 className="text-[32px]">{pet.emoji}</h1>
              <h1>{pet.name}</h1>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
