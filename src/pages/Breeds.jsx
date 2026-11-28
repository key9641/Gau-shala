import React from 'react'
import { BookOpen, BarChart2, PieChart as PieChartIcon } from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { useData } from '../context/DataContext'
import { BreedCard } from '../components/BreedCard'

export const Breeds = () => {
  const { breeds } = useData()
  const breedStats = breeds.map((breed) => ({
    ...breed,
    count: breed.cowsCount || 0
  }))

  const totalCowsCount = breedStats.reduce((sum, breed) => sum + breed.count, 0)
  const colors = ['#2D6A4F', '#D97706', '#8C5338', '#52B788', '#B08968', '#E07A5F']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5 text-amber-700" />
          <span>Indigenous Cattle Preservation</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-stone-900">
          Cow Breeds at GauSeva
        </h1>
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
          Explore the six breeds cared for at our sanctuary and see their population distribution.
        </p>
      </div>

      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-100 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gau-green-700">Population Analytics</span>
            <h2 className="text-2xl font-serif font-bold text-stone-900 mt-0.5">Breed-Wise Distribution</h2>
          </div>
          <div className="bg-gau-green-50 px-4 py-2 rounded-2xl border border-gau-green-200 text-gau-green-900 text-xs font-bold flex items-center gap-2">
            <span>Total Cows in Sanctuary:</span>
            <span className="text-base font-extrabold text-gau-green-800">{totalCowsCount}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 h-80 w-full">
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BarChart2 className="w-4 h-4 text-gau-green-600" />
              <span>Cows Count per Breed</span>
            </h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={breedStats} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <XAxis dataKey="name" angle={-35} textAnchor="end" interval={0} tick={{ fontSize: 11, fill: '#6B7280' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#6B7280' }} />
                <Tooltip
                  formatter={(value) => [`${value} Cows`, 'Population']}
                  contentStyle={{ backgroundColor: '#1F2937', borderRadius: '12px', color: '#FFF', border: 'none' }}
                />
                <Bar dataKey="count" fill="#2D6A4F" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-5 h-80 w-full flex flex-col items-center">
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 flex items-center gap-1.5 self-start">
              <PieChartIcon className="w-4 h-4 text-amber-600" />
              <span>Breed Share Percentage</span>
            </h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={breedStats}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={95}
                  paddingAngle={3}
                >
                  {breedStats.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value} cows (${totalCowsCount ? Math.round((value / totalCowsCount) * 100) : 0}%)`, name]}
                  contentStyle={{ backgroundColor: '#1F2937', borderRadius: '12px', color: '#FFF', border: 'none' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Breed Catalogue</span>
            <h2 className="text-2xl font-serif font-bold text-stone-900 mt-0.5">Our Six Cow Breeds</h2>
          </div>
          <span className="text-xs font-semibold text-stone-500">Showing {breedStats.length} breeds cared for at GauSeva</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {breedStats.map((breed) => (
            <BreedCard key={breed.id || breed.name} breed={breed} totalCows={totalCowsCount} />
          ))}
        </div>
      </section>
    </div>
  )
}
