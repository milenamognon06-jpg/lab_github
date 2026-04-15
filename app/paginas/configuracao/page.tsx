export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Guia de Configuração do Git + GitHub
        </h1>

        {/* Passo 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            1 - Instalar o Git via Terminal
          </h2>
          <p className="mb-3 text-gray-300">
            Execute o comando abaixo no terminal para instalar o Git:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>
              winget install --id Git.Git -e --source winget
            </code>
          </pre>
        </section>

        {/* Passo 1.1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            1.1 - Reiniciar o Visual Studio Code
          </h2>
          <p className="text-gray-300">
            Após a instalação do Git, lembre-se de reiniciar o VS Code para que
            ele reconheça corretamente o Git no sistema.
          </p>
        </section>

        {/* Passo 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            2 - Verificar a versão do Git
          </h2>
          <p className="mb-3 text-gray-300">
            Use o comando abaixo para verificar se o Git foi instalado
            corretamente:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>git --version</code>
          </pre>
        </section>

        {/* Passo 3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            3 - Configurar Identidade
          </h2>
          <p className="mb-3 text-gray-300">
            Configure seu nome de usuário e email no Git com os comandos abaixo:
          </p>

          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto mb-4">
            <code>
              git config --global user.email email@exemplo.com
            </code>
          </pre>

          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>
              git config --global user.name SeuNomeUsuario
            </code>
          </pre>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 mt-12">
          <p>Guia básico para começar com Git 🚀</p>
        </footer>
      </div>
    </main>
  );
}