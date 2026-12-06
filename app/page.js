export default function Home() {
  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">NEXT.JS APP</p>
        <h1>项目已经建好了</h1>
        <p className="description">
          这是一个基于 Next.js App Router 的起始页面。你可以从这里继续开发自己的应用。
        </p>
        <div className="actions">
          <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer">
            阅读 Next.js 文档
          </a>
          <a className="secondary" href="https://github.com/pony775/git" target="_blank" rel="noreferrer">
            查看 GitHub 仓库
          </a>
        </div>
      </section>
    </main>
  );
}
