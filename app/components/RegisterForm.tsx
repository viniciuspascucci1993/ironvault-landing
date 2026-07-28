"use client";

import { useState } from "react";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [segment, setSegment] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://bff.ironvaultpayments.com.br/api/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            password: Math.random().toString(36).slice(-12) + "A1!", // senha temporaria
            role: "MERCHANT",
            source: "landing",
            businessName: business,
            phone,
            segment, // ← adiciona
          }),
        },
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Erro ao solicitar acesso");
      }

      setSuccess(true);
    } catch (err: unknown) {
      const error = err as { message?: string };
      setError(error.message || "Erro ao solicitar acesso");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center space-y-4">
        <div className="text-4xl">🎉</div>
        <h4 className="text-white font-medium text-lg">Solicitação enviada!</h4>
        <p className="text-slate-400 text-sm">
          Verifique seu email — enviamos um link para você definir sua senha.
          Nossa equipe entrará em contato em breve!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-slate-300 text-sm mb-1 block">
            Nome completo
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-700 text-white rounded-lg px-4 py-2.5 border border-slate-600 focus:outline-none focus:border-indigo-500"
            placeholder="Seu nome"
            required
          />
        </div>
        <div>
          <label className="text-slate-300 text-sm mb-1 block">E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-700 text-white rounded-lg px-4 py-2.5 border border-slate-600 focus:outline-none focus:border-indigo-500"
            placeholder="seu@email.com"
            required
          />
        </div>
        <div>
          <label className="text-slate-300 text-sm mb-1 block">
            Nome do negócio
          </label>
          <input
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            className="w-full bg-slate-700 text-white rounded-lg px-4 py-2.5 border border-slate-600 focus:outline-none focus:border-indigo-500"
            placeholder="Sua empresa ou loja"
            required
          />
        </div>
        <div>
          <label className="text-slate-300 text-sm mb-1 block">
            Telefone (opcional)
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-slate-700 text-white rounded-lg px-4 py-2.5 border border-slate-600 focus:outline-none focus:border-indigo-500"
            placeholder="(11) 99999-9999"
          />
        </div>

        <div>
          <label className="text-slate-300 text-sm mb-1 block">
            Segmento (opcional)
          </label>
          <select
            value={segment}
            onChange={(e) => setSegment(e.target.value)}
            className="w-full bg-slate-700 text-white rounded-lg px-4 py-2.5 border border-slate-600 focus:outline-none focus:border-indigo-500"
          >
            <option value="">Selecione o segmento</option>
            <option value="calcados">Calçados</option>
            <option value="cosmeticos">Cosméticos</option>
            <option value="roupas">Roupas</option>
            <option value="alimentos">Alimentos</option>
            <option value="eletronicos">Eletrônicos</option>
            <option value="outros">Outros</option>
          </select>
        </div>
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition-colors disabled:opacity-50"
      >
        {loading ? "Enviando..." : "Solicitar acesso"}
      </button>
    </form>
  );
}
