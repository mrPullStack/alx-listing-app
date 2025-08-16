import Head from 'next/head';
import Card from '@/components/common/Card';


import type { ReactNode } from 'react';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

export default function Home(){

  const listings = [
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/villa1.jpg",
        badge: "60% Off"
    },
    {
        title: "Villa Anrecife Beach House",
        location: "Sidemen, Bali, Indonesia",
        price: "$2450",
        rating: 4.76,
        reviews: 24,
        guests: 8,
        beds: 4,
        baths: 4,
        image: "/assets/image2.png",
        badge: "60% Off"
    },
];

return (
  <>
      <Head>
        <title>ALX Listing App</title>
        <meta name="description" content="A modern Airbnb-like listing page scaffolded with Next.js, TypeScript, Tailwind and ESLint." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">ALX Listing App</h1>
          <p className="text-sm text-gray-600">Milestone 1: Scaffolding & Initial Setup</p>
        </header>

        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((item, idx) => (
            <Card
              key={idx}
              title={item.title}
              location={item.location}
              price={item.price}
              image={item.image}
              rating={item.rating}
              beds={item.beds}
              baths={item.baths}
              actionLabel="View"
              onActionClick={() => alert(`Clicked: ${item.title}`)}
            />
          ))}
        </section>
      </main>
    </>
);

}