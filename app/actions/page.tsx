"use client";

import { Badge, Button, ButtonGroup, Separator, Toggle, ToggleGroup, ToggleGroupItem } from "@mivabyte/ui";
import { ArrowRight, Bold, Bookmark, Check, Italic, Settings, Underline } from "lucide-react";
import Link from "next/link";

import { PageIntro, Panel, Section } from "../_components/showcase";

const buttonVariants = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const;
const badgeVariants = ["default", "secondary", "destructive", "outline"] as const;

export default function ActionsPage() {
  return (
    <main>
      <PageIntro eyebrow="Components / 01" title="Actions" count="5 families" description="Official Button, Button Group, Badge, Toggle, and Toggle Group primitives across all variants, sizes, and states." />
      <div className="px-4 md:px-12 py-6 pb-20">
        <Section index="01.1" title="Button" description="Six variants and four sizes, with icons, asChild link composition, disabled, and invalid states.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Button / variants" wide>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  {buttonVariants.map((variant) => (
                    <Button variant={variant} key={variant} className="capitalize">
                      {variant}
                    </Button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground m-0 leading-normal">
                  Standard semantic button roles supporting solid primary, outline, muted secondary, ghost, destructive alerts, and inline text links.
                </p>
              </div>
            </Panel>
            <Panel name="Button / sizes">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <Button size="lg">Large</Button>
                  <Button size="default">Default</Button>
                  <Button size="sm">Small</Button>
                  <Button size="icon" aria-label="Settings">
                    <Settings className="size-4" />
                  </Button>
                </div>
                <span className="text-[11px] text-muted-foreground block">
                  Heights: lg (40px), default (36px), sm (32px), and square icon button.
                </span>
              </div>
            </Panel>
            <Panel name="Button / icons">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Button>
                    <Check className="size-4 mr-1.5" />
                    Leading icon
                  </Button>
                  <Button variant="outline">
                    Trailing icon
                    <ArrowRight className="size-4 ml-1.5" />
                  </Button>
                  <Button size="icon" variant="secondary" aria-label="Quick settings">
                    <Settings className="size-4" />
                  </Button>
                </div>
                <span className="text-[11px] text-muted-foreground block">
                  Icons paired with button labels maintain optical balance and accessible labels.
                </span>
              </div>
            </Panel>
            <Panel name="Button / states and links">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Button disabled>Disabled</Button>
                  <Button aria-invalid="true">Invalid</Button>
                  <Button asChild variant="link" className="px-0">
                    <Link href="/content">Rendered anchor link →</Link>
                  </Button>
                </div>
                <span className="text-[11px] text-muted-foreground block">
                  Preserves native disabled semantics, aria-invalid borders, and polymorphic anchor rendering.
                </span>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="01.2" title="Button Group" description="Grouped buttons sharing border and layout boundaries.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="ButtonGroup / time ranges">
              <div className="space-y-3">
                <ButtonGroup>
                  <Button variant="outline" size="sm">Years</Button>
                  <Button variant="outline" size="sm">Months</Button>
                  <Button variant="outline" size="sm">Days</Button>
                </ButtonGroup>
                <p className="text-xs text-muted-foreground m-0">
                  Segmented range selector sharing unified borders and corner rounding.
                </p>
              </div>
            </Panel>
            <Panel name="ButtonGroup / primary actions">
              <div className="space-y-3">
                <ButtonGroup>
                  <Button size="sm">First</Button>
                  <Button size="sm">Second</Button>
                  <Button size="sm">Third</Button>
                </ButtonGroup>
                <p className="text-xs text-muted-foreground m-0">
                  Solid button group for connected primary workflow actions.
                </p>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="01.3" title="Badge" description="All four standard variants, plus icon pairings and linked badges.">
          <div className="grid grid-cols-1 gap-6">
            <Panel name="Badge / variants & states">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-foreground block">Semantic variants</span>
                  <div className="flex flex-wrap items-center gap-3">
                    {badgeVariants.map((variant) => (
                      <Badge variant={variant} key={variant} className="capitalize">
                        {variant}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-foreground block">Status & Link indicators</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge>
                      <Check className="size-3 mr-1" />
                      Complete
                    </Badge>
                    <Badge variant="outline">
                      Continue
                      <ArrowRight className="size-3 ml-1" />
                    </Badge>
                    <Badge variant="secondary">
                      <Link href="/feedback" className="no-underline hover:underline">Linked badge</Link>
                    </Badge>
                    <Badge variant="destructive">
                      Needs attention
                    </Badge>
                  </div>
                </div>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="01.4" title="Toggle & Toggle Group" description="Single toggle and multi-item toggle groups for selectable states and toolbar actions.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Toggle / standalone states">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Toggle aria-label="Toggle bold" defaultPressed>
                    <Bold className="size-4" />
                  </Toggle>
                  <Toggle variant="outline" aria-label="Toggle bookmark">
                    <Bookmark className="size-4" />
                  </Toggle>
                  <Toggle disabled aria-label="Disabled toggle">
                    <Italic className="size-4" />
                  </Toggle>
                </div>
                <span className="text-xs text-muted-foreground block">
                  Two-state button for toggling independent visual options.
                </span>
              </div>
            </Panel>
            <Panel name="ToggleGroup / rich text toolbar">
              <div className="space-y-3">
                <ToggleGroup type="multiple">
                  <ToggleGroupItem value="bold" aria-label="Toggle bold">
                    <Bold className="size-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="italic" aria-label="Toggle italic">
                    <Italic className="size-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="underline" aria-label="Toggle underline">
                    <Underline className="size-4" />
                  </ToggleGroupItem>
                </ToggleGroup>
                <span className="text-xs text-muted-foreground block">
                  Multi-item selection container preserving collective keyboard focus and state.
                </span>
              </div>
            </Panel>
          </div>
        </Section>
      </div>
    </main>
  );
}
