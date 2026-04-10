'use client';

import { useState } from 'react';
import { Bird } from '@/lib/types';
import StatusBadge from '@/components/StatusBadge';

export default function AdminPage() {
  const [secret, setSecret] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [birds, setBirds] = useState<Bird[]>([]);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/admin/birds?secret=${encodeURIComponent(secret)}`);
    if (res.ok) {
      const data = await res.json();
      setBirds(data);
      setAuthenticated(true);
    } else {
      setError('Invalid secret');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this bird?')) return;
    await fetch(`/api/admin/birds/${id}?secret=${encodeURIComponent(secret)}`, { method: 'DELETE' });
    setBirds((prev) => prev.filter((b) => b.id !== id));
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Admin Secret</label>
              <input
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button type="submit" className="w-full bg-blue-700 text-white font-semibold py-2.5 rounded-lg hover:bg-blue-800 transition-colors">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin – Birds</h1>
        <a href="/admin/new" className="bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-800 transition-colors text-sm">+ New Bird</a>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Name</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Ring</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Status</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Price</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {birds.map((bird) => (
              <tr key={bird.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{bird.name}</td>
                <td className="px-4 py-3 text-gray-600">{bird.ringNumber}</td>
                <td className="px-4 py-3"><StatusBadge status={bird.status} /></td>
                <td className="px-4 py-3 text-gray-600">{bird.price ? `${bird.currency || 'USD'} ${bird.price}` : '—'}</td>
                <td className="px-4 py-3 flex gap-2">
                  <a href={`/admin/edit/${bird.id}`} className="text-blue-600 hover:underline">Edit</a>
                  <button onClick={() => handleDelete(bird.id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
