import type { GetStaticProps } from "next";
import type { ToolsOfSpecialty } from "@/application/get-tools";
import { loadTools } from "@/composition/tools";
import { SOURCE_CODE_URL } from "@/domain/site";
import type { Specialty } from "@/domain/specialty";
import type { ToolKind } from "@/domain/tool-kind";
import { ButtonLink } from "@/ui/atoms/button-link/button-link";
import { Seo } from "@/ui/atoms/seo/seo";
import { CallToAction } from "@/ui/organisms/call-to-action/call-to-action";
import { FeatureSection } from "@/ui/organisms/feature-section/feature-section";
import { PageIntro } from "@/ui/organisms/page-intro/page-intro";
import { ToolGroup } from "@/ui/organisms/tool-group/tool-group";
import { MainTemplate } from "@/ui/templates/main-template/main-template";

interface Props {
  tools: ToolsOfSpecialty[];
}

const TOOL_GUIDE_URL = `${SOURCE_CODE_URL}/blob/main/CONTRIBUTING.md#proposer-un-outil-ou-un-skill`;

const sections: Record<Specialty, { id: string; kicker: string; title: string; description: string }> = {
  data: {
    id: "data",
    kicker: "// data",
    title: "Data",
    description: "De quoi explorer, ranger et interroger des données.",
  },
  cybersecurity: {
    id: "cybersecurite",
    kicker: "// cybersécurité",
    title: "Cybersécurité",
    description:
      "De quoi observer un réseau et tester une application, toujours sur tes propres machines ou sur une plateforme d'entraînement.",
  },
  "artificial-intelligence": {
    id: "ia",
    kicker: "// ia",
    title: "Intelligence artificielle",
    description: "De quoi entraîner, faire tourner et partager des modèles.",
  },
};

const groups: Record<ToolKind, { title: string; description: string }> = {
  software: {
    title: "À installer sur ta machine",
    description: "Des logiciels gratuits pour pratiquer, chacun avec son guide d'installation.",
  },
  "agent-skill": {
    title: "Skills pour ton agent IA",
    description:
      "Des instructions prêtes à l'emploi qui apprennent une tâche à ton agent de code (Claude Code, Codex…). Un skill peut lancer des commandes sur ta machine : lis-le avant de l'installer.",
  },
};

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { tools: await loadTools() },
});

export default function Tools({ tools }: Props) {
  return (
    <>
      <Seo
        title="Outils et skills · DevXplore"
        description="Les outils à installer et les skills d'agents IA pour pratiquer la data, la cybersécurité et l'IA, choisis pour les étudiants."
      />
      <MainTemplate>
        <PageIntro
          kicker="// outils"
          title="Outils et skills"
          lead="Les outils à installer pour pratiquer ta spécialité, et des skills qui apprennent de nouvelles tâches à ton agent IA. Chacun mène à son guide d'installation."
        />
        {tools.map(({ specialty, kinds }) => (
          <FeatureSection key={specialty} {...sections[specialty]}>
            {kinds.map(({ kind, tools: kindTools }) => (
              <ToolGroup key={kind} {...groups[kind]} tools={kindTools} />
            ))}
          </FeatureSection>
        ))}
        <CallToAction
          kicker="// contribuer"
          title="Un outil ou un skill à partager ?"
          description="Cette sélection est faite par les étudiants. Propose le tien par une pull request : il sera relu avant d'être publié."
          action={
            <ButtonLink href={TOOL_GUIDE_URL} variant="primary">
              Proposer un outil
            </ButtonLink>
          }
        />
      </MainTemplate>
    </>
  );
}
