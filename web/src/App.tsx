import React, { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import ExpenseForm from './components/ExpenseForm'

export default function App() {
  const [expenses, setExpenses] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [darkMode, setDarkMode] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [userId, setUserId] = useState('')

  // Cargar gastos al inicio
  useEffect(() => {
    const loadExpenses = async () => {
      setLoading(true)
      const { data } = await supabase.from('expenses').select('*')
      setExpenses(data || [])
      setLoading(false)
    }
    loadExpenses()
  }, [])

  // Cargar categorías al inicio
  useEffect(() => {
    const loadCategories = async () => {
      const { data } = await supabase.from('categories').select('*')
      console.log('Categorías cargadas:', data)
      setCategories(data || [])
    }
    loadCategories()
  }, [])

  // Definir las tarjetas de categorías después de cargar los datos
  const categoryCards = [
    {
      id: categories.find((c) => c.name === 'Bencina')?.id || '',
      name: 'Bencina',
      icon: '⛽',
      color: 'from-red-500 to-orange-500',
    },
    {
      id: categories.find((c) => c.name === 'Gastos Comunes')?.id || '',
      name: 'Gastos Comunes',
      icon: '🏠',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: categories.find((c) => c.name === 'Supermercado')?.id || '',
      name: 'Supermercado',
      icon: '🛒',
      color: 'from-green-500 to-emerald-500',
    },
  ]

  // Función para manejar la selección de categoría
  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId)
  }

  // Función para agregar gasto
  const handleAdd = async (expense: any) => {
    setLoading(true)
    setError('')

    const { error } = await supabase.from('expenses').insert([expense])
    if (error) {
      setError(error.message)
    } else {
      const { data } = await supabase.from('expenses').select('*')
      setExpenses(data || [])
    }
    setLoading(false)
  }

  // Función para eliminar gasto
  const handleDelete = async (id: string) => {
    setLoading(true)
    setError('')
    const { error } = await supabase.from('expenses').delete().eq('id', id)
    if (error) setError(error.message)
    else {
      // Recargar gastos después de eliminar
      const { data } = await supabase.from('expenses').select('*')
      setExpenses(data || [])
    }
    setLoading(false)
  }

  // Función para obtener el nombre de la categoría
  const getCategoryName = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId)
    return cat ? cat.name : 'Sin categoría'
  }

  // Filtrar gastos (puedes personalizar el filtro si lo necesitas)
  const filteredExpenses = expenses

  // Función getTotals corregida
  const getTotals = (period: 'day' | 'week' | 'month') => {
    const now = new Date()
    const startDate = new Date()

    switch (period) {
      case 'day':
        startDate.setHours(0, 0, 0, 0)
        break
      case 'week':
        startDate.setDate(now.getDate() - 7)
        break
      case 'month':
        startDate.setDate(1)
        break
    }

    return Math.round(
      expenses
        .filter((exp) => new Date(exp.spent_at) >= startDate)
        .reduce((sum, exp) => sum + Number(exp.amount), 0)
    )
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
      }`}
    >
      {/* Header con logo */}
      <header
        className={`w-full py-4 sm:py-6 sticky top-0 z-10 transition-colors duration-200 backdrop-blur-sm ${
          darkMode ? 'bg-gray-800/50' : 'bg-white/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between sm:justify-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-2xl sm:text-3xl">💰</span>
            <h1 className="text-xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Control de Gastos
            </h1>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors ${
              darkMode
                ? 'bg-gray-700 hover:bg-gray-600'
                : 'bg-gray-200 hover:bg-gray-300'
            } ml-2 sm:ml-4`}
          >
            {darkMode ? '🌞' : '🌙'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
          {/* Columna izquierda: Tarjetas de categorías y totales */}
          <div className="space-y-4 sm:space-y-8">
            {/* Tarjetas de categorías rápidas */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 grid-flow-row">
              {categoryCards
                .filter((card) => card.id && card.id !== '')
                .map((card) => (
                  <button
                    key={card.id}
                    onClick={() => handleCategorySelect(card.id!)}
                    className={`
                    h-16 sm:h-20 rounded-lg p-2 sm:p-3 flex flex-col items-center justify-center
                    bg-gradient-to-br ${card.color}
                    ${
                      selectedCategory === card.id
                        ? 'ring-2 ring-white ring-opacity-60'
                        : ''
                    }
                    transform transition-all duration-200 hover:scale-105 active:scale-95
                    shadow-lg hover:shadow-xl hover:-translate-y-0.5
                  `}
                  >
                    <span className="text-2xl mb-1">{card.icon}</span>
                    <span className="font-medium text-[11px] text-white/95">
                      {card.name}
                    </span>
                  </button>
                ))}
            </div>

            {/* Tarjetas de totales */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              <div
                className={`backdrop-blur rounded-lg sm:rounded-xl p-2 sm:p-4 text-center transition-colors duration-200 ${
                  darkMode ? 'bg-gray-800/50' : 'bg-white/50 shadow-lg'
                }`}
              >
                <span
                  className={`block text-xs sm:text-sm mb-1 ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  Hoy
                </span>
                <span className="text-lg sm:text-2xl font-bold text-blue-500">
                  ${getTotals('day')}
                </span>
              </div>
              <div
                className={`backdrop-blur rounded-xl p-4 text-center transition-colors duration-200 ${
                  darkMode ? 'bg-gray-800/50' : 'bg-white/50 shadow-lg'
                }`}
              >
                <span
                  className={`block text-sm mb-1 ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  Semana
                </span>
                <span className="text-2xl font-bold text-purple-500">
                  ${getTotals('week')}
                </span>
              </div>
              <div
                className={`backdrop-blur rounded-xl p-4 text-center transition-colors duration-200 ${
                  darkMode ? 'bg-gray-800/50' : 'bg-white/50 shadow-lg'
                }`}
              >
                <span
                  className={`block text-sm mb-1 ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  Mes
                </span>
                <span className="text-2xl font-bold text-pink-500">
                  ${getTotals('month')}
                </span>
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario */}
          <div>
            <ExpenseForm
              onAdd={handleAdd}
              selectedCategory={selectedCategory}
              categories={categories}
            />
          </div>
        </div>

        {/* Lista de gastos */}
        <div className="mt-8 sm:mt-12">
          <h2
            className={`text-lg sm:text-xl font-semibold mb-3 sm:mb-4 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            Últimos gastos
          </h2>
          <div
            className={`backdrop-blur rounded-lg sm:rounded-xl overflow-hidden transition-colors duration-200 ${
              darkMode ? 'bg-gray-800/30' : 'bg-white/30 shadow-lg'
            }`}
          >
            {loading && (
              <div className="flex justify-center items-center p-3 sm:p-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-t-2 border-blue-500"></div>
              </div>
            )}
            {error && (
              <div className="text-center p-3 sm:p-4 text-red-500">{error}</div>
            )}
            {!loading && !error && filteredExpenses.length === 0 && (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <span className="text-4xl mb-3">📊</span>
                <p
                  className={`text-lg ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  No tienes gastos
                </p>
              </div>
            )}
            {!loading && !error && filteredExpenses.length > 0 && (
              <ul
                className={`divide-y ${
                  darkMode ? 'divide-gray-700' : 'divide-gray-200'
                }`}
              >
                {filteredExpenses.map((exp) => (
                  <li
                    key={exp.id}
                    className={`p-3 sm:p-4 transition-all duration-200 ${
                      darkMode ? 'hover:bg-gray-700/30' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-center flex-wrap sm:flex-nowrap gap-2">
                      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                        <span className="text-xl sm:text-2xl shrink-0">
                          {categoryCards.find((c) => c.id === exp.category_id)
                            ?.icon || '📝'}
                        </span>
                        <div className="min-w-0">
                          <span className="font-medium block truncate">
                            {exp.description || 'Sin descripción'}
                          </span>
                          <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-gray-700 text-gray-300">
                            {getCategoryName(exp.category_id)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-4 ml-auto">
                        <span className="font-bold text-green-400 whitespace-nowrap">
                          ${Math.round(Number(exp.amount))}
                        </span>
                        <span className="text-xs text-gray-400 hidden sm:inline">
                          {new Date(exp.spent_at).toLocaleDateString()}
                        </span>
                        <button
                          onClick={() => handleDelete(exp.id)}
                          className="relative p-2 rounded-full hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all duration-200 transform hover:scale-110 active:scale-95"
                          title="Eliminar"
                          disabled={loading}
                        >
                          {loading ? (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-t-2 border-current"></div>
                            </div>
                          ) : (
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
