import { useState } from "react";
import { Link } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import { FeaturedProducts } from "../components/FeaturedProducts";
import { SectionHeading } from "../components/shared";
import ProductCard from "../components/ProductCard";
import { SEED_CATEGORIES, SEED_COLLECTIONS } from "../data/seed";
import { LowerHomeSections } from "../components/LowerHomeSections";
import { getProducts } from "../lib/persistence";

export default function Home() {
  const products = getProducts();
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative">
        <div className="grid min-h-[520px] grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div className="order-2 px-6 py-10 lg:order-1 lg:px-16">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-amber-700">Est. 1998 · Mumbai</p>
            <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">
              Timeless Jewels,
              <br />
              <span className="italic text-amber-800">Modern Soul</span>
            </h1>
            <p className="mt-5 max-w-md text-stone-600">
              Discover handcrafted fine jewellery, and try it on yourself with our AI Virtual Try-On before you buy.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="rounded-full bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 px-7 py-3 text-sm font-medium text-white shadow-lg shadow-amber-800/25 transition hover:shadow-xl hover:shadow-amber-800/30 hover:brightness-110"
              >
                Shop Collection
              </Link>
              <Link to="/product/p3" className="rounded-full border border-stone-300 px-7 py-3 text-sm font-medium">
                Try it On with AI
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <img src="/images/hero/hero-main.jpg" alt="Hero jewellery" className="h-full max-h-[620px] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Browse by" title="Shop by Category" />
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {SEED_CATEGORIES.map((c) => (
              <Link key={c.id} to={`/shop?category=${c.id}`} className="group">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent" />
                  <p className="absolute bottom-4 left-4 font-serif text-xl text-white">{c.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="bg-stone-100 py-14">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Curated edits" title="Featured Collections" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SEED_COLLECTIONS.map((c) => (
              <Link key={c.id} to={`/shop?collection=${c.id}`} className="group overflow-hidden rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-lg">
                <div className="aspect-square overflow-hidden rounded-xl">
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <p className="mt-3 font-serif text-lg">{c.name}</p>
                <p className="text-sm text-stone-500">{c.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FeaturedProducts />

      <section className="pb-14">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Loved by many" title="Best Sellers" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <LowerHomeSections products={newArrivals} />
    </div>
  );
}