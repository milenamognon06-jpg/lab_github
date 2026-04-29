export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Guia para Publicar Projeto no Vercel 🚀
        </h1>

        {/* Passo 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            1 - Criar conta no Vercel
          </h2>
          <p className="mb-3 text-gray-300">
            Acesse o site da Vercel e crie sua conta usando o GitHub.
          </p>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>https://vercel.com</code>
          </pre>
        </section>

        {/* Passo 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            2 - Fazer login com GitHub
          </h2>
          <p className="mb-3 text-gray-300">
            Clique em <strong>Continue with GitHub</strong> para conectar sua conta.
          </p>
        </section>

        {/* Passo 3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            3 - Importar repositório
          </h2>
          <p className="mb-3 text-gray-300">
            Após o login, clique em <strong>New Project</strong> e selecione o
            repositório que deseja publicar.
          </p>
        </section>

        {/* Passo 4 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            4 - Configurar o projeto
          </h2>
          <p className="mb-3 text-gray-300">
            O Vercel geralmente identifica automaticamente projetos Next.js.
            Verifique se está tudo correto:
          </p>

          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>
              Framework Preset: Next.js
            </code>
          </pre>
        </section>

        {/* Passo 5 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            5 - Deploy do projeto
          </h2>
          <p className="mb-3 text-gray-300">
            Clique em <strong>Deploy</strong> para iniciar a publicação do site.
          </p>
        </section>

        {/* Passo 6 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            6 - Aguarde a publicação
          </h2>
          <p className="mb-3 text-gray-300">
            O Vercel fará o build automático do projeto e publicará seu site.
          </p>
        </section>

        {/* Passo 7 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            7 - Acessar o link do site
          </h2>
          <p className="mb-3 text-gray-300">
            Após finalizar o deploy, o Vercel fornecerá um link semelhante a:
          </p>

          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>
              https://meu-projeto.vercel.app
            </code>
          </pre>
        </section>

        {/* Passo 8 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            8 - Atualizações automáticas
          </h2>
          <p className="mb-3 text-gray-300">
            Sempre que você fizer um novo:
          </p>

          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto mb-4">
            <code>git add .</code>
          </pre>

          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto mb-4">
            <code>git commit -m {"nova atualização"}</code>
          </pre>

          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>git push origin main</code>
          </pre>

          <p className="mt-3 text-gray-300">
            O Vercel atualizará automaticamente seu site.
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 mt-12">
          <p>Seu site está online no Vercel 🌍✨</p>
        </footer>
      </div>
    </main>
  );
}