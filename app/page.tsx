'use client';

import { useState } from 'react';
import { User, Image as ImageIcon } from 'lucide-react';

/* =======================
   TIPOS
======================= */

interface UserProfile {
  name: string;
  role: string;
  avatarUrl: string;
}

interface Item {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

/* =======================
   COMPONENTE PRINCIPAL
======================= */

export default function SistemaCompleto() {
  /* ===== PERFIL ===== */
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Seu Nome',
    role: 'Sua Profissão',
    avatarUrl: 'https://github.com/github.png'
  });

  /* ===== ESTOQUE ===== */
  const [items, setItems] = useState<Item[]>([]);
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');

  /* ===== TEMA ===== */
  const [darkMode, setDarkMode] = useState(false);

  /* =======================
     FUNÇÕES PERFIL
  ======================= */

  const handleProfileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  /* =======================
     FUNÇÕES ESTOQUE
  ======================= */

  const handleAddItem = () => {
    if (!newItemName.trim() || !newItemPrice) return;

    const newItem: Item = {
      id: Date.now(),
      name: newItemName,
      quantity: 0,
      price: parseFloat(newItemPrice)
    };

    setItems((prev) => [...prev, newItem]);
    setNewItemName('');
    setNewItemPrice('');
  };

  const increaseQuantity = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 0
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  /* =======================
     UTILITÁRIOS
  ======================= */

  const formatCurrency = (value: number) =>
    value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });

  const totalEstoque = items.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  /* =======================
     UI
  ======================= */

  return (
    <div
      className={`min-h-screen p-8 space-y-16 transition-colors duration-300 ${
        darkMode ? 'bg-slate-900 text-white' : 'bg-slate-100 text-black'
      }`}
    >
      {/* BOTÃO TEMA */}
      <div className="flex justify-end">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-2 rounded text-white transition ${
            darkMode
              ? 'bg-purple-600 hover:bg-purple-700'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {darkMode ? 'Tema Claro' : 'Tema Escuro'}
        </button>
      </div>

      {/* ================= CADASTRO DE PESSOA ================= */}

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* FORMULÁRIO */}
        <div
          className={`p-6 rounded-xl shadow ${
            darkMode ? 'bg-slate-800' : 'bg-white'
          }`}
        >
          <h2 className="text-2xl font-bold mb-4">
            👤 Cadastro de Pessoa
          </h2>

          <div className="space-y-4">
            <input
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder="Nome"
              className={`w-full p-2 border rounded outline-none focus:ring-2 ${
                darkMode
                  ? 'bg-slate-700 border-slate-600 focus:ring-purple-500'
                  : 'bg-white border-gray-300 focus:ring-blue-500'
              }`}
            />

            <input
              name="role"
              value={profile.role}
              onChange={handleProfileChange}
              placeholder="Profissão"
              className={`w-full p-2 border rounded outline-none focus:ring-2 ${
                darkMode
                  ? 'bg-slate-700 border-slate-600 focus:ring-purple-500'
                  : 'bg-white border-gray-300 focus:ring-blue-500'
              }`}
            />

            <input
              name="avatarUrl"
              value={profile.avatarUrl}
              onChange={handleProfileChange}
              placeholder="URL da foto (GitHub)"
              className={`w-full p-2 border rounded outline-none focus:ring-2 ${
                darkMode
                  ? 'bg-slate-700 border-slate-600 focus:ring-purple-500'
                  : 'bg-white border-gray-300 focus:ring-blue-500'
              }`}
            />
          </div>
        </div>

        {/* PREVIEW */}
        <div className="flex flex-col items-center">
          <div
            className={`w-64 h-96 rounded-3xl shadow-2xl border-t-[12px] flex flex-col items-center p-6 text-center ${
              darkMode
                ? 'bg-slate-800 border-purple-500'
                : 'bg-white border-blue-600'
            }`}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden mb-4 bg-slate-300">
              <img
                src={profile.avatarUrl}
                alt="Avatar"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://via.placeholder.com/150';
                }}
              />
            </div>

            <h2 className="text-xl font-bold">
              {profile.name}
            </h2>

            <p
              className={`font-medium mb-6 ${
                darkMode ? 'text-purple-400' : 'text-blue-600'
              }`}
            >
              {profile.role}
            </p>

            <div
              className={`mt-auto flex gap-6 ${
                darkMode ? 'text-purple-400' : 'text-blue-500'
              }`}
            >
              <User size={20} />
              <ImageIcon size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* ================= GERENCIADOR DE PRODUTOS ================= */}

      <div>
        <h2 className="text-3xl font-bold mb-6">
          Gerenciador de Produtos
        </h2>

        {/* ADICIONAR PRODUTO */}
        <div className="flex gap-2 mb-6">
          <input
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            placeholder="Nome do produto"
            className={`p-2 border rounded w-full ${
              darkMode
                ? 'bg-slate-800 border-slate-600'
                : 'bg-white border-gray-300'
            }`}
          />

          <input
            type="number"
            step="0.01"
            value={newItemPrice}
            onChange={(e) => setNewItemPrice(e.target.value)}
            placeholder="Valor (R$)"
            className={`p-2 border rounded w-40 ${
              darkMode
                ? 'bg-slate-800 border-slate-600'
                : 'bg-white border-gray-300'
            }`}
          />

          <button
            onClick={handleAddItem}
            className={`px-4 rounded text-white ${
              darkMode
                ? 'bg-purple-600 hover:bg-purple-700'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            Adicionar
          </button>
        </div>

        {/* LISTA DE PRODUTOS */}
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded shadow flex justify-between items-center ${
                darkMode ? 'bg-slate-800' : 'bg-white'
              }`}
            >
              <div>
                <h3 className="font-bold">{item.name}</h3>
                <p>Valor: {formatCurrency(item.price)}</p>
                <p>Quantidade: {item.quantity}</p>
                <p>Total: {formatCurrency(item.quantity * item.price)}</p>

                {item.quantity < 3 && (
                  <p className="text-red-500 font-bold">
                    ⚠ Estoque Baixo
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="bg-yellow-500 text-white px-3 rounded"
                >
                  -
                </button>

                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="bg-green-600 text-white px-3 rounded"
                >
                  +
                </button>

                <button
                  onClick={() => removeItem(item.id)}
                  disabled={item.quantity > 0}
                  className={`px-3 rounded text-white ${
                    item.quantity > 0
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-red-600'
                  }`}
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* TOTAL GERAL */}
        <div className="mt-8 text-xl font-bold">
          Valor Total em Estoque: {formatCurrency(totalEstoque)}
        </div>
      </div>
    </div>
  );
}