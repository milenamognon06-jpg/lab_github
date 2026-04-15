export default function Page() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Título */}
        <h1 className="text-4xl font-bold text-center mb-6">
          Enviar Projeto para o GitHub 🚀
        </h1>

        <p className="text-gray-400 text-center mb-10">
          Siga os passos abaixo para empacotar, versionar e enviar seu projeto.
        </p>

        {/* Passo 1 */}
        <section className="mb-8 bg-gray-800 p-6 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-semibold mb-3">
            1 - Empacotar os arquivos para envio
          </h2>
          <p className="text-gray-300 mb-3">
            Adicione todos os arquivos do projeto para o commit:
          </p>
          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto">
            <code>git add .</code>
          </pre>
        </section>

        {/* Passo 2 */}
        <section className="mb-8 bg-gray-800 p-6 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-semibold mb-3">
            2 - Criar a versão do commit
          </h2>
          <p className="text-gray-300 mb-3">
            Crie um commit com uma mensagem descritiva:
          </p>
          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto">
            <code>git commit -m versão do commit</code>
          </pre>
        </section>

        {/* Passo 3 */}
        <section className="mb-8 bg-gray-800 p-6 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-semibold mb-3">
            3 - Enviar os arquivos para o GitHub
          </h2>
          <p className="text-gray-300 mb-3">
            Envie os arquivos para o repositório remoto:
          </p>
          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto">
            <code>git push -u origin main</code>
          </pre>

          <p className="text-gray-400 mt-3">
            Ou, dependendo do projeto:
          </p>

          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto mt-2">
            <code>git push -u origin master</code>
          </pre>
        </section>

        {/* Passo 3.1 */}
        <section className="mb-8 bg-gray-800 p-6 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-semibold mb-3">
            3.1 - Verificar em qual branch você está
          </h2>
          <p className="text-gray-300 mb-3">
            Use o comando abaixo para ver a branch atual:
          </p>
          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto">
            <code>git branch</code>
          </pre>
        </section>

        {/* Dica */}
        <section className="bg-gray-800 p-5 rounded-xl border border-gray-700">
          <h3 className="text-lg font-semibold mb-2">💡 Dica</h3>
          <p className="text-gray-300">
            Sempre verifique se você está na branch correta antes de fazer o{" "}
            <code>git push</code>.
          </p>
        </section>

        {/* Rodapé */}
        <footer className="text-center text-gray-500 mt-10">
          Guia básico de envio para GitHub
        </footer>
      </div>
    </main>
  );
}