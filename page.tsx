import { Header } from "@/components/header"
import { NewsCard } from "@/components/news-card"
import { AdBanner } from "@/components/ad-banner"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { Footer } from "@/components/footer"

const featuredNews = {
  title: "Economia brasileira registra crescimento de 2,8% no último trimestre",
  excerpt:
    "Dados do IBGE mostram recuperação do PIB nacional com destaque para o setor de serviços e indústria. Especialistas apontam tendência positiva para os próximos meses.",
  category: "Economia",
  date: "Há 2 horas",
  image: "/economia-brasileira-crescimento.jpg",
}

const newsData = [
  {
    title: "Nova tecnologia promete revolucionar energia solar no Brasil",
    excerpt: "Startup brasileira desenvolve painéis solares 40% mais eficientes que os modelos tradicionais.",
    category: "Tecnologia",
    date: "Há 3 horas",
    image: "/energia-solar-tecnologia.jpg",
  },
  {
    title: "Seleção brasileira convocada para próximos jogos das Eliminatórias",
    excerpt: "Técnico anuncia lista com novidades e retornos importantes para os confrontos decisivos.",
    category: "Esportes",
    date: "Há 4 horas",
    image: "/selecao-brasileira-futebol.jpg",
  },
  {
    title: "Mercado financeiro reage positivamente a novas medidas econômicas",
    excerpt: "Bolsa de valores fecha em alta após anúncio de políticas de incentivo ao crescimento.",
    category: "Economia",
    date: "Há 5 horas",
  },
  {
    title: "Descoberta arqueológica revela nova civilização pré-colombiana",
    excerpt: "Pesquisadores encontram vestígios de sociedade avançada na região amazônica.",
    category: "Ciência",
    date: "Há 6 horas",
  },
  {
    title: "Inteligência artificial aplicada na medicina salva vidas",
    excerpt: "Sistema desenvolvido por universidade brasileira detecta doenças com 95% de precisão.",
    category: "Saúde",
    date: "Há 7 horas",
    image: "/inteligencia-artificial-medicina.jpg",
  },
  {
    title: "Mudanças climáticas: Brasil apresenta novo plano ambiental",
    excerpt: "Governo anuncia metas ambiciosas para redução de emissões até 2030.",
    category: "Meio Ambiente",
    date: "Há 8 horas",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Breaking News Banner */}
        <div className="bg-accent text-accent-foreground p-4 rounded-lg mb-8">
          <div className="flex items-center">
            <span className="bg-accent-foreground text-accent px-3 py-1 rounded text-sm font-bold mr-4">URGENTE</span>
            <p className="text-sm md:text-base">
              Presidente anuncia novo pacote de investimentos em infraestrutura no valor de R$ 100 bilhões
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured News */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-balance">Destaque Principal</h2>
              <NewsCard {...featuredNews} featured />
            </section>

            {/* Ad Banner */}
            <div className="mb-12">
              <AdBanner size="horizontal" className="w-full" />
            </div>

            {/* Latest News Grid */}
            <section>
              <h2 className="text-2xl font-bold mb-6 text-balance">Últimas Notícias</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {newsData.map((news, index) => (
                  <NewsCard key={index} {...news} />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Newsletter Signup */}
            <NewsletterSignup />

            {/* Vertical Ad */}
            <AdBanner size="vertical" />

            {/* Trending Topics */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-4">Mais Lidas</h3>
              <div className="space-y-4">
                {[
                  "Nova descoberta sobre vacina contra COVID-19",
                  "Preços dos combustíveis sobem 5% na semana",
                  "Artista brasileiro ganha Grammy Internacional",
                  "Startup brasileira é vendida por US$ 1 bilhão",
                  "Novo aplicativo revoluciona transporte público",
                ].map((title, index) => (
                  <div key={index} className="flex items-start space-x-3 pb-3 border-b border-border last:border-b-0">
                    <span className="bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded">
                      {index + 1}
                    </span>
                    <p className="text-sm text-foreground hover:text-accent cursor-pointer transition-colors">
                      {title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Square Ad */}
            <AdBanner size="square" className="mx-auto" />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
