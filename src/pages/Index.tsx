import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import LocationCard from "@/components/LocationCard";
import Sidebar from "@/components/Sidebar";
import WeatherWidget from "@/components/widgets/WeatherWidget";
import MostVisitedWidget from "@/components/widgets/MostVisitedWidget";
import NearYouWidget from "@/components/widgets/NearYouWidget";
import EventsTodayWidget from "@/components/widgets/EventsTodayWidget";
import AdSenseAd from "@/components/AdSenseAd";

const Index = () => {
  return (
    <Layout>
      <div className="space-y-12 p-4 md:p-6">
        {/* Hero Section */}
        <section
          className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-lg bg-cover bg-center text-white shadow-lg"
          style={{ backgroundImage: "url('/placeholder.svg')" }}
        >
          <div className="absolute inset-0 bg-black opacity-50 rounded-lg"></div>
          <div className="relative z-10 max-w-3xl p-6 text-center">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              Viva Lumiar como um local
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-base sm:text-lg md:text-xl">
              Descubra cachoeiras secretas, prove sabores únicos e conecte-se com a essência da Serra Fluminense. Mais que um destino,
              uma experiência autêntica.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button size="lg" className="w-full rounded-full bg-accent px-8 py-6 text-base text-white shadow-lg hover:bg-accent/90 sm:w-auto sm:text-lg">
                Descobrir agora <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full rounded-full border-white px-8 py-6 text-base text-white shadow-lg hover:bg-white hover:text-primary sm:w-auto sm:text-lg"
              >
                Baixar App
              </Button>
            </div>
          </div>
        </section>

        {/* AdSense Ad after Hero Section */}
        <AdSenseAd slot="YOUR_AD_SLOT_ID_9" format="auto" style={{ height: '250px', maxWidth: '728px', margin: 'auto' }} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          {/* Content Area */}
          <div className="space-y-12">
            {/* Seções Principais - Destaques da Semana */}
            <section className="py-6 sm:py-8">
              <h2 className="mb-6 text-center text-2xl font-bold sm:text-3xl md:mb-8 md:text-4xl">Destaques da Semana</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <LocationCard
                  image="/placeholder.svg"
                  title="Trilha da Cachoeira Secreta"
                  description="Aventura e natureza exuberante."
                  category="Natureza & Aventura"
                  rating={4.8}
                  distance="2.3km"
                  time="1h trilha"
                  badges={[{ type: 'imperdivel', text: 'Imperdível' }]}
                  href="#"
                />
                <LocationCard
                  image="/placeholder.svg"
                  title="Festival Gastronômico de Lumiar"
                  description="Sabores locais e chefs renomados."
                  category="Sabores Locais"
                  rating={4.5}
                  badges={[{ type: 'evento', text: 'Evento Hoje' }]}
                  href="#"
                />
                <LocationCard
                  image="/placeholder.svg"
                  title="Pousada Recanto da Montanha"
                  description="Conforto e tranquilidade."
                  category="Hospedagem Única"
                  rating={4.9}
                  badges={[{ type: 'popular', text: 'Popular' }]}
                  href="#"
                />
              </div>
            </section>

            {/* AdSense Ad within content */}
            <AdSenseAd slot="YOUR_AD_SLOT_ID_2" format="rectangle" style={{ height: '300px', maxWidth: '728px', margin: 'auto' }} />

            {/* Seções de Conteúdo - Locais Imperdíveis */}
            <section className="rounded-lg bg-muted p-4 py-6 sm:p-6 sm:py-8">
              <h2 className="mb-6 text-center text-2xl font-bold sm:text-3xl md:mb-8 md:text-4xl">Locais Imperdíveis</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <LocationCard
                  image="/placeholder.svg"
                  title="Mirante do Sol Nascente"
                  description="O mundo visto de outro ângulo."
                  category="Natureza & Aventura"
                  rating={4.7}
                  distance="5km"
                  time="30min caminhada"
                  badges={[{ type: 'gratuito', text: 'Gratuito' }]}
                  href="#"
                />
                <LocationCard
                  image="/placeholder.svg"
                  title="Queijaria Artesanal da Vovó"
                  description="Do campo direto para sua mesa."
                  category="Sabores Locais"
                  rating={4.9}
                  badges={[{ type: 'novo', text: 'Novo' }]}
                  href="#"
                />
              </div>
            </section>
          </div>

          {/* Sidebar Area */}
          <Sidebar className="lg:sticky lg:top-4 h-fit">
            <WeatherWidget />
            <MostVisitedWidget />
            <NearYouWidget />
            <EventsTodayWidget />
            {/* AdSense Ad in Sidebar */}
            <AdSenseAd slot="YOUR_AD_SLOT_ID_3" format="vertical" style={{ height: '600px', maxWidth: '300px', margin: 'auto' }} />
          </Sidebar>
        </div>
      </div>
    </Layout>
  );
};

export default Index;