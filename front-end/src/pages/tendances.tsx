import type { GetStaticProps } from "next";
import type { TrendsOfSpecialty } from "@/application/get-trends";
import { loadTrends } from "@/composition/trends";
import { PageIntro } from "@/ui/organisms/page-intro/page-intro";
import { MainTemplate } from "@/ui/templates/main-template/main-template";

interface Props {
  trends: TrendsOfSpecialty[];
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { trends: await loadTrends() },
});

export default function Trends() {
  return (
    <MainTemplate>
      <PageIntro
        kicker="// tendances"
        title="Tendances"
        lead="Les technologies et les pratiques qui comptent en ce moment en data, en cybersécurité et en IA, expliquées simplement. Chacune mène à une ressource pour aller plus loin."
      />
    </MainTemplate>
  );
}
