'use client';

import { useState, useMemo } from 'react';
import { getAllBirds } from '@/lib/birds';
import BirdCard from '@/components/BirdCard';
import { BirdStatus, Bird } from '@/lib/types';

export default function BirdsPage() {
  const allBirds = getAllBirds();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<BirdStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<Bird['breedType'] | 'all'>('all');
  const [sexFilter, setSexFilter] = useState<Bird['sex'] | 'all'>('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'newest'>('featured');

  const filtered = useMemo(() => {
    let results = allBirds;
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(
        (b) => b.name.toLowerCase().includes(q) || b.ringNumber.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') results = results.filter((b) => b.status === statusFilter);
    if (typeFilter !== 'all') results = results.filter((b) => b.breedType === typeFilter);
    if (sexFilter !== 'all') results = results.filter((b) => b.sex === sexFilter);
    if (minPrice) results = results.filter((b) => b.price != null && b.price >= Number(minPrice));
    if (maxPrice) results = results.filter((b) => b.price != null && b.price <= Number(maxPrice));

    if (sortBy === 'featured') results = [...results].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    else if (sortBy === 'price_asc') results = [...results].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    else if (sortBy === 'price_desc') results = [...results].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    else if (sortBy === 'newest') results = [...results].sort((a, b) => (b.dateOfBirth || '').localeCompare(a.dateOfBirth || ''));

    return results;
  }, [allBirds, search, statusFilter, typeFilter, sexFilter, minPrice, maxPrice, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">Birds for Sale</h1>
        <p className="text-gray-600 mt-2">Browse our collection of elite racing and show pigeons</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <input
            type="text"
            placeholder="Search name or ring..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 xl:col-span-2"
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as BirdStatus | 'all')} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All Statuses</option>
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
            <option value="sold">Sold</option>
          </select>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as Bird['breedType'] | 'all')} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All Types</option>
            <option value="racing">Racing</option>
            <option value="show">Show</option>
            <option value="stock">Stock</option>
            <option value="other">Other</option>
          </select>
          <select value={sexFilter} onChange={(e) => setSexFilter(e.target.value as Bird['sex'] | 'all')} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All Sexes</option>
            <option value="cock">Cock</option>
            <option value="hen">Hen</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="featured">Featured First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
        <div className="flex gap-3 mt-3">
          <input type="number" placeholder="Min price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="w-32 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="number" placeholder="Max price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="w-32 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-xl mb-2">No birds match your filters</p>
          <button onClick={() => { setSearch(''); setStatusFilter('all'); setTypeFilter('all'); setSexFilter('all'); setMinPrice(''); setMaxPrice(''); }} className="text-blue-600 hover:underline text-sm">Clear all filters</button>
        </div>
      ) : (
        <>
          <p className="text-gray-500 text-sm mb-4">{filtered.length} bird{filtered.length !== 1 ? 's' : ''} found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((bird) => (
              <BirdCard key={bird.id} bird={bird} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
