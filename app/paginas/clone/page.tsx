export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Guia para Clonar e Enviar Projeto para Seu GitHub 🚀
        </h1>

        {/* Passo 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            1 - Clonar um projeto do GitHub
          </h2>
          <p className="mb-3 text-gray-300">
            Use o comando abaixo para clonar um projeto do GitHub para sua máquina:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>
              git clone {"url-do-projeto"} {"nome-da-pasta"}
            </code>
          </pre>
        </section>

        {/* Passo 1.1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            1.1 - Navegar até a pasta do projeto
          </h2>
          <p className="mb-3 text-gray-300">
            Entre na pasta do projeto clonado:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>cd nome-da-pasta</code>
          </pre>
        </section>

        {/* Passo 1.2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            1.2 - Ver o conteúdo da pasta
          </h2>
          <p className="mb-3 text-gray-300">
            Confira os arquivos do projeto:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>ls</code>
          </pre>
        </section>

        {/* Passo 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            2 - Instalar as dependências do projeto
          </h2>
          <p className="mb-3 text-gray-300">
            Após clonar o projeto, instale todas as dependências:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>npm install</code>
          </pre>
        </section>

        {/* Passo 3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            3 - Verificar o repositório conectado
          </h2>
          <p className="mb-3 text-gray-300">
            Veja qual repositório remoto está vinculado ao projeto:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>git remote -v</code>
          </pre>
        </section>

        {/* Passo 3.2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            3.2 - Remover o repositório original
          </h2>
          <p className="mb-3 text-gray-300">
            Remova a conexão com o repositório antigo:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>git remote remove origin</code>
          </pre>
        </section>

        {/* Passo 4 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            4 - Conectar ao seu repositório
          </h2>
          <p className="mb-3 text-gray-300">
            Adicione o link do seu repositório GitHub:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>
              git remote add origin {"url-do-seu-repositorio"}
            </code>
          </pre>
        </section>

        {/* Passo 4.2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            4.2 - Ir para a branch main
          </h2>
          <p className="mb-3 text-gray-300">
            Defina a branch principal como main:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>git branch -M main</code>
          </pre>
        </section>

        {/* Passo 5 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            5.1 - Preparar arquivos para envio
          </h2>
          <p className="mb-3 text-gray-300">
            Adicione todos os arquivos ao commit:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>git add .</code>
          </pre>
        </section>

        {/* Passo 5.2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            5.2 - Criar um commit
          </h2>
          <p className="mb-3 text-gray-300">
            Crie uma nova versão do projeto:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>git commit -m {"versao 1"}</code>
          </pre>
        </section>

        {/* Passo 5.3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            5.3 - Enviar para o GitHub
          </h2>
          <p className="mb-3 text-gray-300">
            Envie o projeto para o seu repositório:
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>git push -u origin main</code>
          </pre>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 mt-12">
          <p>Agora seu projeto estará no seu próprio GitHub 🎉</p>
        </footer>
      </div>
    </main>
  );
}