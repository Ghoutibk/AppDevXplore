import type { GetStaticProps } from "next";
import type { TrendsOfSpecialty } from "@/application/get-trends";
import { loadTrends } from "@/composition/trends";
import type { Specialty } from "@/domain/specialty";
import { Seo } from "@/ui/atoms/seo/seo";
import { TrendCard } from "@/ui/molecules/trend-card/trend-card";
import { FeatureSection } from "@/ui/organisms/feature-section/feature-section";
import { PageIntro } from "@/ui/organisms/page-intro/page-intro";
import { MainTemplate } from "@/ui/templates/main-template/main-template";

interface Props {
  trends: TrendsOfSpecialty[];
}

const sections: Record<Specialty, { id: string; kicker: string; title: string; description: string }> = {
  data: {
    id: "data",
    kicker: "// data",
    title: "Data",
    description: "Les outils et les architectures qui changent la façon de traiter les données.",
  },
  cybersecurity: {
    id: "cybersecurite",
    kicker: "// cybersécurité",
    title: "Cybersécurité",
    description: "De nouvelles façons de protéger les comptes, le code et les applications.",
  },
  "artificial-intelligence": {
    id: "ia",
    kicker: "// ia",
    title: "Intelligence artificielle",
    description: "Ce que les modèles savent faire de nouveau, et comment t'en servir.",
  },
};

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { trends: await loadTrends() },
});

export default function Trends({ trends }: Props) {
  return (
    <>
      <Seo
        title="Tendances · DevXplore"
        description="Les technologies et les pratiques qui comptent en ce moment en data, cybersécurité et IA, expliquées simplement pour les étudiants."
      />
      <MainTemplate>
        <PageIntro
          kicker="// tendances"
          title="Tendances"
          lead="Les technologies et les pratiques qui comptent en ce moment en data, en cybersécurité et en IA, expliquées simplement. Chacune mène à une ressource pour aller plus loin."
        />
        {trends.map(({ specialty, trends: specialtyTrends }) => (
          <FeatureSection key={specialty} {...sections[specialty]}>
            {specialtyTrends.map((trend) => (
              <TrendCard key={trend.title} trend={trend} />
            ))}
          </FeatureSection>
        ))}
      </MainTemplate>
    </>
  );
}
