export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-100 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Título */}
        <h1 className="text-4xl font-bold mb-6 text-center">
          Conectar Projeto do Visual Studio ao GitHub 🚀
        </h1>

        <p className="text-gray-400 text-center mb-10">
          Siga os passos abaixo para conectar seu projeto ao repositório do GitHub.
        </p>

        {/* Passo 1 */}
        <div className="mb-8 p-6 bg-gray-800 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-semibold mb-2">
            1 - Criar um repositório no GitHub
          </h2>
          <p className="text-gray-300">
            Acesse o GitHub e crie um novo repositório. Copie a URL do repositório
            criado.
          </p>
        </div>

        {/* Passo 2 */}
        <div className="mb-8 p-6 bg-gray-800 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-semibold mb-2">
            2 - Inicializar o Git no projeto
          </h2>
          <p className="text-gray-300 mb-3">
            Na pasta do projeto no Visual Studio, execute:
          </p>
          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto">
            <code>git init</code>
          </pre>
          <p className="text-gray-400 mt-2">
            Isso inicializa o Git dentro da pasta do projeto.
          </p>
        </div>

        {/* Passo 3 */}
        <div className="mb-8 p-6 bg-gray-800 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-semibold mb-2">
            3 - Verificar o repositório conectado
          </h2>
          <p className="text-gray-300 mb-3">
            Use o comando abaixo para verificar se já existe um repositório conectado:
          </p>
          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto">
            <code>git remote -v</code>
          </pre>
        </div>

        {/* Passo 4 */}
        <div className="mb-8 p-6 bg-gray-800 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-semibold mb-2">
            4 - Conectar ao repositório criado
          </h2>
          <p className="text-gray-300 mb-3">
            Conecte seu projeto ao repositório com o comando:
          </p>
          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto">
            <code>
              git remote add origin https://github.com/usuario/repositorio
            </code>
          </pre>
        </div>

        {/* Passo 5 */}
        <div className="mb-8 p-6 bg-gray-800 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-semibold mb-2">
            5 - Remover e reconectar repositório (se necessário)
          </h2>

          <p className="text-gray-300 mb-3">
            Para remover um repositório conectado:
          </p>

          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto mb-4">
            <code>git remote remove origin</code>
          </pre>

          <p className="text-gray-300 mb-3">
            Depois conecte ao novo repositório:
          </p>

          <pre className="bg-black p-4 rounded-lg text-green-400 overflow-x-auto">
            <code>
              git remote add origin https://github.com/usuario/repositorio
            </code>
          </pre>
        </div>

        {/* Dica */}
        <div className="p-5 bg-gray-800 border border-gray-700 rounded-xl">
          <h3 className="text-lg font-semibold mb-2">💡 Dica</h3>
          <p className="text-gray-300">
            Sempre execute <code>git remote -v</code> para garantir que o
            repositório correto está conectado.
          </p>
        </div>

        {/* Rodapé */}
        <footer className="text-center text-gray-500 mt-10">
          Guia básico de GitHub
        </footer>
      </div>
    </main>
  );
}