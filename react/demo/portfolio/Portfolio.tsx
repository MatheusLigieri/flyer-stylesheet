import { useState } from "react";
import {
  Button, Case, Contact, Dialog, Footer, Grid, Hero, Icon, LinkButton, LinkRow, LinkRows, ListGroup,
  Marquee, Panel, Section, Segmented, SkipLink, Split, Stack, Timeline, Topbar, TopbarLink, Tracklist,
} from "flyer-react";
import { SITE, type CaseItem, type Copy } from "./content";
import { useLang } from "./useLang";

function CasePanel({ item, ratio }: { item: CaseItem; ratio?: "4x3" }) {
  return <Panel ratio={ratio} image={item.image} imageAlt={item.imageAlt} caption={item.stack} />;
}

function CaseCard({ item, copy, onOpen, as }: { item: CaseItem; copy: Copy; onOpen: () => void; as?: "div" | "article" }) {
  return (
    <Case
      as={as}
      title={item.title}
      meta={item.sector}
      summary={item.summary}
      stats={item.figures}
      impact={item.impact}
      impactLabel={copy.cases.labels.impact}
      action={
        <LinkButton aria-label={`${copy.cases.details}: ${item.title}`} onClick={onOpen}>
          {copy.cases.details}
        </LinkButton>
      }
    />
  );
}

export function Portfolio() {
  const { lang, setLang, copy } = useLang();
  const [openCase, setOpenCase] = useState<CaseItem | null>(null);

  const [lead, ...pair] = copy.cases.items.filter((item) => item.featured);
  const bSide = copy.cases.items.filter((item) => !item.featured);
  const [first, second] = copy.hero.titleLines;

  return (
    <>
      <SkipLink>{lang === "en" ? "Skip to content" : "Pular para o conteúdo"}</SkipLink>
      <Topbar
        brand={["Seu", "Nome"]}
        brandLabel={copy.nav.home}
        start={
          <>
            <TopbarLink href="#casos">{copy.nav.cases}</TopbarLink>
            <TopbarLink href="#trajetoria">{copy.nav.timeline}</TopbarLink>
          </>
        }
        end={
          <>
            <TopbarLink href="#ferramentas">{copy.nav.stack}</TopbarLink>
            <Segmented
              label={copy.nav.language}
              value={lang}
              onChange={setLang}
              options={[
                { value: "pt-br", label: "PT" },
                { value: "en", label: "EN" },
              ]}
            />
            <Button href="#contato" size="sm">
              {copy.nav.cta}
            </Button>
          </>
        }
      />

      <main id="conteudo">
        <Hero
          title={
            <>
              {first}
              {second ? (
                <>
                  <br />
                  {second}
                </>
              ) : null}
            </>
          }
          lead={copy.hero.subtitle}
          actions={
            <>
              <Button href="#casos">{copy.hero.ctaCases}</Button>
              <Button href={SITE.heroLink.href} target="_blank" rel="noreferrer" variant="quiet">
                <Icon name="github" /> {SITE.heroLink.label}
              </Button>
            </>
          }
        />
        <Marquee items={copy.marquee} pauseLabel={copy.marqueeControls.pause} playLabel={copy.marqueeControls.play} />

        <Section id="casos" alt title={copy.cases.title}>
          {lead ? (
            <Split as="article" center>
              <CasePanel item={lead} ratio="4x3" />
              <CaseCard item={lead} copy={copy} onOpen={() => setOpenCase(lead)} />
            </Split>
          ) : null}
          {pair.length ? (
            <Split ratio="5-7">
              {pair.map((item) => (
                <Stack gap="sm" key={item.title}>
                  <CasePanel item={item} />
                  <CaseCard item={item} copy={copy} onOpen={() => setOpenCase(item)} as="article" />
                </Stack>
              ))}
            </Split>
          ) : null}
          {bSide.length ? (
            <Stack gap="lg">
              <h3 className="display-s">{copy.cases.bSide}</h3>
              <Tracklist
                items={bSide.map((item) => ({
                  id: item.title,
                  title: item.title,
                  meta: item.sector,
                  summary: item.summary,
                  stack: item.stack,
                  action: (
                    <LinkButton aria-label={`${copy.cases.details}: ${item.title}`} onClick={() => setOpenCase(item)}>
                      {copy.cases.details}
                    </LinkButton>
                  ),
                }))}
              />
            </Stack>
          ) : null}
        </Section>

        <Section id="trajetoria" title={copy.timeline.title} lead={copy.timeline.text}>
          <Timeline items={copy.timeline.items.map((item) => ({ period: item.period, title: item.company, text: item.role, current: item.current }))} />
        </Section>

        <Section id="ferramentas" alt title={copy.stack.title}>
          <Grid>
            {copy.stack.groups.map((group) => (
              <ListGroup key={group.title} title={group.title} items={group.items} />
            ))}
          </Grid>
        </Section>

        <Contact title={copy.contact.title} text={copy.contact.text} status={copy.contact.status}>
          <LinkRows>
            {SITE.contacts.map((link) => (
              <LinkRow key={link.id} label={copy.contact.labels[link.id]} value={link.value} href={link.href} external={"external" in link && link.external} />
            ))}
          </LinkRows>
        </Contact>
      </main>

      <Footer start={copy.footer[0]} end={`${copy.footer[1]} | ${new Date().getFullYear()}`} />

      <Dialog
        open={openCase !== null}
        onClose={() => setOpenCase(null)}
        tag={openCase?.sector}
        title={openCase?.title}
        closeLabel={copy.cases.close}
        details={(["context", "challenge", "contribution", "result"] as const)
          .filter((key) => openCase?.[key])
          .map((key) => ({ term: copy.cases.labels[key], detail: openCase?.[key] }))}
        foot={openCase?.stack}
      />
    </>
  );
}
