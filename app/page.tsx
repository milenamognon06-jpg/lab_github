import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-4xl flex-col gap-12 py-20 px-6 sm:px-16 bg-white dark:bg-black">

        {/* Header */}
        <div className="flex items-center gap-4">
          <Image
            src="/github.png"
            alt="GitHub logo"
            width={50}
            height={50}
          />
          <h1 className="text-3xl font-bold text-black dark:text-white">
            O que é o GitHub?
          </h1>
        </div>

        {/* Introdução */}
        <section className="flex flex-col gap-4">
          <p className="text-lg text-zinc-700 dark:text-zinc-300">
            O GitHub é uma plataforma online usada para armazenar, compartilhar e colaborar em projetos de código. Ele funciona com o sistema de controle de versão chamado <strong>Git</strong>.
          </p>

          <p className="text-lg text-zinc-700 dark:text-zinc-300">
            Desenvolvedores do mundo inteiro utilizam o GitHub para trabalhar juntos, acompanhar mudanças no código e organizar seus projetos.
          </p>
        </section>

        {/* Para que serve */}
        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-semibold text-black dark:text-white">
            Para que serve o GitHub?
          </h2>

          <ul className="flex flex-col gap-3 text-zinc-700 dark:text-zinc-300 list-disc list-inside">
            <li>📦 Armazenar projetos de código na nuvem</li>
            <li>👥 Trabalhar em equipe no mesmo projeto</li>
            <li>🕒 Controlar versões e histórico de mudanças</li>
            <li>🐞 Gerenciar erros e melhorias (issues)</li>
            <li>🚀 Publicar projetos e portfólios</li>
          </ul>
        </section>

        {/* Como funciona */}
        <section className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-black dark:text-white">
            Como funciona?
          </h2>

          <p className="text-zinc-700 dark:text-zinc-300">
            No GitHub, você cria repositórios (repos), que são pastas onde seu projeto fica armazenado. Com o Git, você pode salvar versões do seu código, voltar atrás se algo der errado e colaborar com outras pessoas facilmente.
          </p>
        </section>

        {/* Botões */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://github.com"
            target="_blank"
            className="flex h-12 items-center justify-center rounded-full bg-black text-white px-6 transition hover:bg-zinc-800 dark:bg-white dark:text-black"
          >
            Acessar GitHub
          </a>

          <a
            href="https://docs.github.com"
            target="_blank"
            className="flex h-12 items-center justify-center rounded-full border border-zinc-300 px-6 transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Documentação
          </a>
        </div>

      </main>
    </div>
  );
}