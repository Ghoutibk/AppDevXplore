import { ButtonLink } from "@/ui/atoms/button-link/button-link";
import { Seo } from "@/ui/atoms/seo/seo";
import { PageIntro } from "@/ui/organisms/page-intro/page-intro";
import { MainTemplate } from "@/ui/templates/main-template/main-template";

const HOME_URL = "/";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page introuvable · DevXplore"
        description="Cette page de DevXplore n'existe pas, ou elle a changé d'adresse."
      />
      <MainTemplate>
        <PageIntro
          kicker="// 404"
          title="Page introuvable"
          lead="Cette page n'existe pas, ou elle a changé d'adresse. Le menu mène aux ressources du site."
          actions={
            <ButtonLink href={HOME_URL} variant="primary">
              Revenir à l&apos;accueil
            </ButtonLink>
          }
        />
      </MainTemplate>
    </>
  );
}
