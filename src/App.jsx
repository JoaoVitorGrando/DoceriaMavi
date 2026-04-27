import { useState } from "react";

const whatsappLink =
  "https://wa.me/5542988836240?text=Oi!%20Quero%20fazer%20uma%20encomenda%20com%20a%20Sonhos%20da%20Mavi.";
const instagramLink = "https://www.instagram.com/sonhosdamavi.doces/";

const brownieProducts = [
  {
    name: "Brownie chocolatudo de brigadeiro",
    availability: "Vendido diariamente na rua",
    image: "/images/brownie-brigadeiro.jpeg",
    description:
      "Brownie intenso com cobertura generosa de brigadeiro, feito para chamar atenção na primeira olhada e conquistar na primeira mordida.",
    rotation: "-rotate-[2deg]",
  },
  {
    name: "Brownie chocolatudo de ninho com brigadeiro",
    availability: "Vendido diariamente na rua",
    image: "/images/brownie-ninho-brigadeiro.jpeg",
    description:
      "Uma combinação cremosa de ninho com brigadeiro em um brownie bem chocolatudo, perfeito para quem ama contraste de sabores.",
    rotation: "rotate-[1deg]",
  },
  {
    name: "Brownie cookie com ninho",
    availability: "Vendido diariamente na rua",
    image: "/images/brownie-cookie-ninho.jpeg",
    description:
      "Brownie com cobertura cremosa de ninho e finalização com cookie, trazendo textura, doçura e um visual impossível de ignorar.",
    rotation: "-rotate-[1deg]",
  },
  {
    name: "Brownie dois amores",
    availability: "Vendido diariamente na rua",
    image: "/images/brownie-dois-amores.jpeg",
    description:
      "Dois recheios em um só doce para quem gosta de variedade, com equilíbrio entre cremosidade e aquele toque artesanal bem marcante.",
    rotation: "rotate-[2deg]",
  },
  {
    name: "Brownie kitkat com brigadeiro",
    availability: "Vendido diariamente na rua",
    image: "/images/brownie-kitkat-brigadeiro.jpeg",
    description:
      "Cobertura cremosa, brigadeiro e finalização com KitKat para um brownie que entrega crocância e exagero na medida certa.",
    rotation: "-rotate-[2deg]",
  },
];

const coneProducts = [
  {
    name: "Cone trufado de Bis",
    availability: "Somente por encomenda",
    image: "/images/cone-bis.jpeg",
    description:
      "Cone recheado e finalizado com pedaços de Bis, preparado por encomenda para chegar bonito, fresco e cheio de textura.",
    rotation: "rotate-[2deg]",
  },
  {
    name: "Cone trufado de M&M",
    availability: "Somente por encomenda",
    image: "/images/cone-mm.jpeg",
    description:
      "Uma opção colorida e divertida, com recheio cremoso e cobertura que transforma o cone em presente, mimo e sobremesa ao mesmo tempo.",
    rotation: "-rotate-[1deg]",
  },
  {
    name: "Cone trufado de Oreo",
    availability: "Somente por encomenda",
    image: "/images/cone-oreo.jpeg",
    description:
      "Cone trufado com identidade marcante, finalizado com Oreo para quem gosta de sabor intenso e acabamento caprichado.",
    rotation: "rotate-[1deg]",
  },
];

const differentials = [
  {
    title: "Feito à mão",
    text: "Cada doce nasce em pequenos lotes, com atenção ao detalhe e sabor de casa.",
    icon: <HandIcon />,
  },
  {
    title: "Porta a porta",
    text: "Os brownies acompanham a rotina da Maria Vitória nas vendas diárias pelas ruas de Guarapuava.",
    icon: <PinIcon />,
  },
  {
    title: "Meta diária de vendas",
    text: "Cada compra ajuda Maria Vitória a bater a meta do dia e seguir investindo no sonho.",
    icon: <HeartIcon />,
  },
];

function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--foreground)]">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-4 sm:px-6 sm:py-6 lg:gap-12 lg:px-8">
        <HeroSection />
        <ProductsSection />
        <PurposeSection />
        <StorySection />
        <DifferentialsSection />
        <OrderSection />
        <DeliverySection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[3rem] border-[3px] border-[var(--border)] bg-[var(--bg)] px-5 py-8 shadow-doodle sm:px-8 sm:py-12">
      <div className="absolute -left-2 top-5 hidden h-12 w-24 -rotate-[8deg] bg-[var(--muted)] opacity-90 sm:block" />
      <div className="absolute right-4 top-4 h-14 w-14 rotate-[12deg] rounded-full border-[3px] border-dashed border-[var(--border)] bg-[var(--highlight)]" />
      <HeaderRibbon />
      <div className="mt-7 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <p className="mb-4 inline-flex -rotate-[2deg] items-center gap-2 bg-[var(--muted)] px-4 py-2 text-sm uppercase tracking-[0.2em] shadow-doodle wobblyMd">
            Guarapuava, PR
          </p>
          <h1 className="max-w-4xl text-5xl leading-[0.95] font-black text-balance sm:text-6xl lg:text-8xl">
            <span className="inline-block -rotate-[2deg]">Transformando</span>{" "}
            <span className="sticky-highlight inline-block rotate-[1deg] px-3 py-1">
              Doces
            </span>{" "}
            em <span className="inline-block -rotate-[1deg]">Sonhos</span>
          </h1>
          <div className="scribble-underline mt-3 w-56 sm:w-72" />
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-balance sm:text-2xl">
            Brownies vendidos diariamente na rua e cones trufados por encomenda, tudo feito para sustentar um sonho que ainda está crescendo.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a className="cta-button text-lg" href={whatsappLink} target="_blank" rel="noreferrer">
              Fazer encomenda
            </a>
            <div className="flex items-center gap-3 text-lg">
              <ArrowDoodle className="h-12 w-20 -rotate-[6deg]" />
              <span className="-rotate-[2deg]">cada compra empurra esse sonho pra frente</span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="hero-photo-stack">
            <article className="photo-note wobbly -rotate-[4deg]">
              <div className="tape tape-left" />
              <img
                className="h-72 w-full rounded-[2rem] object-cover sm:h-80"
                src="/images/brownie-cookie-ninho.jpeg"
                alt="Brownie cookie com ninho da Sonhos da Mavi"
              />
            </article>
            <div className="dream-note wobblyMd rotate-[6deg]">
              <span className="thumbtack" />
              <p className="text-2xl font-black">Um sonho em progresso.</p>
              <p className="mt-2 text-lg">
                Vendas diárias hoje. Um carrinho rodando o Brasil amanhã.
              </p>
            </div>
          </div>
          <div className="absolute -bottom-4 right-2 hidden rotate-[6deg] bg-[var(--highlight)] px-4 py-2 text-lg shadow-doodle wobblyMd sm:block">
            @sonhosdamavi.doces
          </div>
        </div>
      </div>
    </section>
  );
}

function HeaderRibbon() {
  return (
    <header className="header-ribbon">
      <p className="header-brand">Sonhos da Mavi</p>
      <nav className="header-links" aria-label="Atalhos principais">
        <a href={instagramLink} target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a href={whatsappLink} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </nav>
    </header>
  );
}

function ProductsSection() {
  return (
    <section className="section-card relative">
      <SectionBadge>Cardápio com história</SectionBadge>
      <SectionTitle
        title="Cada item tem seu momento"
        subtitle="Toque nos cards para abrir a descrição. Assim a vitrine fica leve, mas cada doce continua tendo o destaque que merece."
      />
      <div className="mt-8 space-y-8">
        <ProductGroup
          title="Brownies do dia"
          note="Vendidos diariamente na rua"
          items={brownieProducts}
        />
        <ProductGroup
          title="Cones trufados"
          note="Somente por encomenda"
          items={coneProducts}
        />
      </div>
    </section>
  );
}

function ProductGroup({ title, note, items }) {
  return (
    <section className="space-y-5">
      <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:justify-between">
        <h3 className="text-3xl font-black sm:text-4xl">{title}</h3>
        <p className="inline-flex rotate-[1deg] bg-[var(--muted)] px-4 py-2 text-base shadow-doodle wobblyMd">
          {note}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((product) => (
          <ExpandableProductCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
}

function ExpandableProductCard({ product }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      className={`product-card product-card-button text-left ${product.rotation} ${open ? "is-open" : ""}`}
      onClick={() => setOpen((current) => !current)}
      aria-expanded={open}
    >
      <div className="overflow-hidden rounded-[2rem] border-[3px] border-[var(--border)] bg-[var(--muted)]">
        <img className="h-72 w-full object-cover" src={product.image} alt={product.name} />
      </div>
      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="inline-flex -rotate-[1deg] bg-[var(--highlight)] px-3 py-2 text-sm uppercase tracking-[0.16em] shadow-doodle wobblyMd">
            {product.availability}
          </p>
          <span className="expand-chip">{open ? "fechar" : "abrir"}</span>
        </div>
        <h4 className="text-3xl leading-tight font-black">{product.name}</h4>
        <div className={`expand-panel ${open ? "open" : ""}`}>
          <p className="text-lg leading-relaxed">{product.description}</p>
        </div>
      </div>
    </button>
  );
}

function PurposeSection() {
  return (
    <section className="section-card purpose-card">
      <SectionBadge>Propósito</SectionBadge>
      <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <h2 className="text-4xl leading-tight font-black sm:text-5xl">
            O doce é o começo. O propósito é maior.
          </h2>
          <div className="mt-5 space-y-4 text-xl leading-relaxed">
            <p>
              Maria Vitória Amadiu tem 20 anos e transformou o que sabe fazer com as mãos em um caminho possível para crescer com independência.
            </p>
            <p>
              Ela vende brownies diariamente de porta em porta em Guarapuava, buscando sua meta de vendas todos os dias, enquanto recebe encomendas especiais de cones trufados.
            </p>
            <p>
              O sonho é continuar vendendo até comprar um carrinho e, no futuro, viajar pelo Brasil levando seus doces, sua história e sua coragem para novas cidades.
            </p>
          </div>
        </div>
        <div className="purpose-notes">
          <div className="purpose-note rotate-[2deg]">
            <p className="purpose-kicker">Auto biografia</p>
            <p className="mt-3 text-xl leading-relaxed">
              “Comecei vendendo com o que eu tinha e com o que eu sabia fazer. Hoje, cada venda é um passo concreto na direção de um sonho que eu quero viver de verdade.”
            </p>
          </div>
          <div className="purpose-stats -rotate-[3deg]">
            <p>20 anos</p>
            <p>meta diária</p>
            <p>sonho com carrinho</p>
            <p>Brasil no horizonte</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <article className="story-card">
        <div className="tape tape-left" />
        <div className="tape tape-right" />
        <span className="thumbtack thumbtack-right" />
        <SectionBadge>Quem faz tudo acontecer</SectionBadge>
        <div className="story-intro">
          <figure className="story-profile">
            <img
              className="h-full w-full object-cover"
              src="/images/maria-vitoria.jpeg"
              alt="Maria Vitória, fundadora da Sonhos da Mavi"
            />
          </figure>
          <div className="story-profile-copy">
            <p className="text-sm uppercase tracking-[0.24em]">Maria Vitória Amadiu</p>
            <p className="mt-2 text-lg leading-relaxed">
              A menina por trás da marca, das vendas porta a porta, das encomendas e do sonho que ainda está ganhando forma.
            </p>
          </div>
        </div>
        <h2 className="mt-3 text-4xl leading-tight font-black sm:text-5xl">
          Um sonho que ainda está sendo construído
        </h2>
        <div className="mt-5 space-y-4 text-xl leading-relaxed">
          <p>
            Maria Vitória faz tudo à mão e sai para vender brownies diariamente de porta em porta, buscando bater sua meta de vendas do dia.
          </p>
          <p>
            Os cones trufados ficam reservados para encomendas, preparados com o mesmo cuidado para datas especiais e pedidos combinados.
          </p>
          <p>
            Cada venda vira um passo real para comprar um carrinho e transformar essa correria bonita em uma estrada cheia de novos encontros pelo Brasil.
          </p>
        </div>
      </article>

      <div className="relative flex items-center justify-center">
        <div className="dream-board w-full max-w-2xl">
          <div className="dream-board-grid">
            <div className="dream-photo large">
              <img
                className="h-full w-full object-cover"
                src="/images/brownie-ninho-brigadeiro.jpeg"
                alt="Brownie com ninho e brigadeiro"
              />
            </div>
            <div className="dream-photo small rotate-[2deg]">
              <img
                className="h-full w-full object-cover"
                src="/images/cone-bis.jpeg"
                alt="Cone trufado de Bis"
              />
            </div>
            <div className="dream-photo small -rotate-[2deg]">
              <img
                className="h-full w-full object-cover"
                src="/images/cone-mm.jpeg"
                alt="Cone trufado de M&M"
              />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-lg">
            <span className="mini-chip -rotate-[2deg]">brownies todos os dias</span>
            <span className="mini-chip rotate-[2deg]">cones por encomenda</span>
            <span className="mini-chip -rotate-[1deg]">meta diária de vendas</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function DifferentialsSection() {
  return (
    <section className="section-card">
      <SectionBadge>Por que escolher a Mavi?</SectionBadge>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        {differentials.map((item, index) => (
          <article
            key={item.title}
            className={`feature-card ${index % 2 === 0 ? "-rotate-[2deg]" : "rotate-[2deg]"}`}
          >
            <div className="icon-circle">{item.icon}</div>
            <h3 className="mt-5 text-3xl font-black">{item.title}</h3>
            <p className="mt-3 text-lg leading-relaxed">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function OrderSection() {
  return (
    <section className="section-card bg-[var(--secondary)]">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <SectionBadge>Peça do seu jeito</SectionBadge>
          <h2 className="mt-3 text-4xl leading-tight font-black sm:text-5xl">
            Peça o seu doce
          </h2>
          <p className="mt-4 max-w-2xl text-xl leading-relaxed">
            Quer saber os brownies que estão saindo na rua hoje ou encomendar cones trufados? Fale direto com a Maria Vitória.
          </p>
        </div>
        <div className="order-actions">
          <a className="cta-button w-full justify-center text-lg" href={whatsappLink} target="_blank" rel="noreferrer">
            Pedir no WhatsApp
          </a>
          <a className="cta-button secondary w-full justify-center text-lg" href={instagramLink} target="_blank" rel="noreferrer">
            Ver no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

function DeliverySection() {
  return (
    <section className="note-card dashed">
      <p className="text-sm uppercase tracking-[0.24em]">Como funciona</p>
      <p className="mt-3 text-3xl leading-tight font-black sm:text-4xl">
        Brownies vendidos diariamente em Guarapuava. Cones trufados somente por encomenda.
      </p>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section className="final-cta">
      <div className="dashed-circle">
        <span className="scribble scribble-top" />
        <span className="scribble scribble-bottom" />
        <p className="text-lg uppercase tracking-[0.26em]">Mais do que um pedido</p>
        <h2 className="mt-4 text-4xl leading-tight font-black text-balance sm:text-5xl lg:text-6xl">
          Você não está comprando só um doce…
        </h2>
        <p className="mt-5 text-2xl leading-relaxed text-balance sm:text-3xl">
          Você está ajudando um sonho a ganhar rodas.
        </p>
        <a className="cta-button mt-8 text-lg" href={whatsappLink} target="_blank" rel="noreferrer">
          Apoiar esse sonho
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-6 bg-[var(--foreground)] px-4 py-8 text-[var(--bg)] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-[2.5rem] border-[3px] border-[var(--bg)] px-5 py-6 wobblyMd">
        <p className="text-4xl font-black">Sonhos da Mavi</p>
        <div className="flex flex-col gap-2 text-xl">
          <a href={instagramLink} target="_blank" rel="noreferrer">
            Instagram: @sonhosdamavi.doces
          </a>
          <a href="tel:+5542988836240">(42) 98883-6240</a>
        </div>
        <p className="text-lg opacity-90">feito com amor por Maria Vitória</p>
      </div>
    </footer>
  );
}

function SectionBadge({ children }) {
  return (
    <p className="inline-flex -rotate-[2deg] bg-[var(--highlight)] px-4 py-2 text-sm uppercase tracking-[0.22em] shadow-doodle wobblyMd">
      {children}
    </p>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="mt-4 max-w-3xl">
      <h2 className="text-4xl leading-tight font-black text-balance sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-xl leading-relaxed text-balance">{subtitle}</p>
    </div>
  );
}

function ArrowDoodle({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 92 48"
    >
      <path
        d="M3 26C24 10 46 11 66 20C72 22 76 25 82 29"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.6"
      />
      <path
        d="M69 15C72 22 78 30 88 35"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.6"
      />
      <path
        d="M67 26C73 26 83 28 89 25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.6"
      />
    </svg>
  );
}

function HandIcon() {
  return (
    <svg aria-hidden="true" className="h-10 w-10" fill="none" viewBox="0 0 48 48">
      <path
        d="M14 25V12C14 9 18 9 18 12V22"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M20 22V9C20 6 24 6 24 9V22"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M26 22V11C26 8 30 8 30 11V24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M32 24V17C32 14 36 14 36 17V31C36 38 31 42 24 42C17 42 12 38 10 31L8 23C7 20 10 18 13 20L14 25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden="true" className="h-10 w-10" fill="none" viewBox="0 0 48 48">
      <path
        d="M24 41C24 41 34 30 34 21C34 15 29.5 10 24 10C18.5 10 14 15 14 21C14 30 24 41 24 41Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M24 24C25.6569 24 27 22.6569 27 21C27 19.3431 25.6569 18 24 18C22.3431 18 21 19.3431 21 21C21 22.6569 22.3431 24 24 24Z"
        fill="currentColor"
      />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg aria-hidden="true" className="h-10 w-10" fill="none" viewBox="0 0 48 48">
      <path
        d="M24 39C17 34 9 28 9 18C9 12.5 13 9 18 9C21.5 9 24 11 24 14C24 11 26.5 9 30 9C35 9 39 12.5 39 18C39 28 31 34 24 39Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </svg>
  );
}

export default App;
