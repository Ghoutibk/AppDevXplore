import type { GetStaticProps } from "next";
import type { ToolsOfSpecialty } from "@/application/get-tools";
import { loadTools } from "@/composition/tools";
import { PageIntro } from "@/ui/organisms/page-intro/page-intro";
import { MainTemplate } from "@/ui/templates/main-template/main-template";

interface Props {
  tools: ToolsOfSpecialty[];
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { tools: await loadTools() },
});

export default function Tools() {
  return (
    <MainTemplate>
      <PageIntro
        kicker="// outils"
        title="Outils et skills"
        lead="Les outils à installer pour pratiquer ta spécialité, et des skills qui apprennent de nouvelles tâches à ton agent IA. Chacun mène à son guide d'installation."
      />
    </MainTemplate>
  );
}
