export default function Home() {
  return (
    <main className='p-6 text-center'>
      <h1 className='text-3xl font-semibold text-rose-800'>Origens Essenciais</h1>
      <p className='text-rose-700 mt-2'>Controle de Estoque e Relatórios</p>
      <a href='/report' className='inline-block mt-5 px-4 py-2 bg-rose-300 rounded-lg border border-rose-400 hover:bg-rose-400 transition'>
        📊 Ir para Relatórios
      </a>
    </main>
  );
}