'use client';
import { useState } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { BarChart, Bar, PieChart, Pie, Cell, Tooltip, XAxis, YAxis, ResponsiveContainer, Legend } from 'recharts';

interface Registro { data: string; feitos: number; vendidos: number; valor: number; }

const DADOS: Registro[] = [
  { data: '2025-11-01', feitos: 20, vendidos: 10, valor: 120 },
  { data: '2025-11-03', feitos: 30, vendidos: 15, valor: 180 },
  { data: '2025-11-05', feitos: 25, vendidos: 20, valor: 240 }
];
const COLORS = ['#f8cdd1', '#f3b8bf', '#e67a8a'];

export default function ReportGenerator() {
  const [inicio, setInicio] = useState('');
  const [fim, setFim] = useState('');
  const [filtrado, setFiltrado] = useState<Registro[]>([]);

  const gerarRelatorio = () => {
    const inicioDate = new Date(inicio);
    const fimDate = new Date(fim);
    const resultado = DADOS.filter(r => {
      const data = new Date(r.data);
      return data >= inicioDate && data <= fimDate;
    });
    setFiltrado(resultado);
  };

  const totalFeitos = filtrado.reduce((a, r) => a + r.feitos, 0);
  const totalVendidos = filtrado.reduce((a, r) => a + r.vendidos, 0);
  const totalValor = filtrado.reduce((a, r) => a + r.valor, 0);

  const exportarPDF = async () => {
    const doc = new jsPDF();
    doc.text('Relatório de Produção e Vendas — Origens Essenciais', 14, 15);
    (doc as any).autoTable({ head: [['Data', 'Feitos', 'Vendidos', 'Valor']], body: filtrado.map(r => [r.data, r.feitos, r.vendidos, 'R$ ' + r.valor.toFixed(2)]), startY: 25 });
    doc.text(`Totais: Feitos ${totalFeitos} | Vendidos ${totalVendidos} | Valor R$ ${totalValor.toFixed(2)}`, 14, (doc as any).lastAutoTable.finalY + 10);
    doc.save('relatorio_sabonetes.pdf');
  };

  return (
    <div className='bg-white p-5 rounded-2xl shadow space-y-4'>
      <div className='flex flex-col sm:flex-row gap-3'>
        <input type='date' value={inicio} onChange={e => setInicio(e.target.value)} className='border rounded-lg p-2 w-full sm:w-1/2' />
        <input type='date' value={fim} onChange={e => setFim(e.target.value)} className='border rounded-lg p-2 w-full sm:w-1/2' />
        <button onClick={gerarRelatorio} className='px-4 py-2 bg-rose-300 rounded-lg border border-rose-400 hover:bg-rose-400 transition'>Gerar</button>
      </div>
      {filtrado.length > 0 && (
        <>
          <div className='space-y-2 text-sm'>
            <p><b>Total Feitos:</b> {totalFeitos}</p>
            <p><b>Total Vendidos:</b> {totalVendidos}</p>
            <p><b>Valor Arrecadado:</b> R$ {totalValor.toFixed(2)}</p>
          </div>
          <div className='flex gap-2'>
            <button onClick={exportarPDF} className='px-3 py-2 bg-rose-200 rounded-lg border border-rose-300 hover:bg-rose-300 transition'>Exportar PDF</button>
          </div>
          <div className='mt-6'>
            <ResponsiveContainer width='100%' height={300}>
              <BarChart data={filtrado}>
                <XAxis dataKey='data' /><YAxis /><Tooltip /><Legend />
                <Bar dataKey='feitos' fill='#f8cdd1' name='Feitos' />
                <Bar dataKey='vendidos' fill='#f3b8bf' name='Vendidos' />
              </BarChart>
            </ResponsiveContainer>
            <ResponsiveContainer width='100%' height={250} className='mt-5'>
              <PieChart>
                <Pie data={[{ name: 'Arrecadado', value: totalValor }, { name: 'Vendido', value: totalVendidos * 10 }]} dataKey='value' nameKey='name' outerRadius={80} label>
                  {COLORS.map((color, index) => (<Cell key={index} fill={color} />))}
                </Pie>
                <Tooltip /><Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}