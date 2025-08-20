import React, { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

interface Expense {
  category_id: string
  description: string
  amount: number
  spent_at: string
  user_id: string
}

interface ExpenseFormProps {
  onAdd: (expense: Expense) => void
  selectedCategory: string
  categories: Array<{ id: string; name: string }>
}

export default function ExpenseForm({
  onAdd,
  selectedCategory,
  categories,
}: ExpenseFormProps) {
  const [category, setCategory] = useState(selectedCategory)
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  // Para pruebas, usar un user_id fijo
  const userId = '00000000-0000-0000-0000-000000000000'

  // Actualizar el select cuando cambie la categoría seleccionada desde las cards
  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory)
    }
  }, [selectedCategory])

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setError('')

    // Validar que la categoría seleccionada sea un UUID válido
    const validCategory = categories.find((cat) => cat.id === category)
    if (!category || !amount || !validCategory) {
      setError('Selecciona una categoría válida y completa el monto.')
      return
    }

    const expense = {
      category_id: category,
      description,
      amount: Number(amount),
      spent_at: new Date().toISOString(),
      user_id: userId,
    }

    await onAdd(expense)
    setDescription('')
    setAmount('')
    setCategory(selectedCategory)
  }

  return (
    <form
      className="bg-gray-800/30 backdrop-blur rounded-xl p-6 space-y-4"
      onSubmit={handleSubmit}
    >
      <h2 className="text-xl font-semibold mb-6 text-center">Agregar gasto</h2>

      <select
        className="w-full bg-gray-700 border-gray-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      >
        <option value="">Selecciona categoría</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        className="w-full bg-gray-700 border-gray-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
        placeholder="Descripción (opcional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="number"
        className="w-full bg-white text-gray-900 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
        placeholder="Monto"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
        min={1}
      />

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg p-3 transition-colors"
      >
        Agregar gasto
      </button>

      {error && <div className="text-center text-red-400 mt-2">{error}</div>}
    </form>
  )
}
