import { PageIntro } from "@/ui/organisms/page-intro/page-intro";
import { MainTemplate } from "@/ui/templates/main-template/main-template";

export default function NotFound() {
  return (
    <MainTemplate>
      <PageIntro
        kicker="// 404"
        title="Page introuvable"
        lead="Cette page n'existe pas, ou elle a changé d'adresse. Le menu mène aux ressources du site."
      />
    </MainTemplate>
  );
}
