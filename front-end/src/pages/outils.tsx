import { PageIntro } from "@/ui/organisms/page-intro/page-intro";
import { MainTemplate } from "@/ui/templates/main-template/main-template";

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
