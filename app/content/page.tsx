"use client";

import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
  Avatar, AvatarFallback, AvatarImage,
  Bubble, Button,
  Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Collapsible, CollapsibleContent, CollapsibleTrigger,
  Item, Kbd, KbdGroup, Marker,
  Message, MessageScroller,
  Separator,
  Typography,
} from "@mivama/ui";
import { ChevronDown, FileText, User } from "lucide-react";
import { useState } from "react";

import { PageIntro, Panel, Section } from "../_components/showcase";

export default function ContentPage() {
  const [collapsibleOpen, setCollapsibleOpen] = useState(false);

  return (
    <main>
      <PageIntro eyebrow="Components / 02" title="Content" count="11 families" description="Typography hierarchy, card surfaces, conversation feeds, keyboard shortcuts, avatars, accordions, and collapsible disclosures." />
      <div className="px-4 md:px-12 py-6 pb-20">
        <Section index="02.1" title="Typography" description="Semantic variants covering document headings, paragraph copy, leads, and small notes.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Typography / headings" wide>
              <div className="space-y-6">
                <div>
                  <Typography variant="h1">Heading 1 Display</Typography>
                  <Typography variant="lead" className="mt-2 text-muted-foreground">
                    Lead copy introduces key concepts with balanced typographic rhythm and readable line heights.
                  </Typography>
                </div>
                <Separator />
                <div className="space-y-1.5">
                  <Typography variant="h2">Heading 2 Section</Typography>
                  <Typography variant="p" className="text-muted-foreground">
                    Standard body paragraph for general layout and readable content blocks across articles and product views.
                  </Typography>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <Typography variant="h3">Heading 3 Subsection</Typography>
                    <Typography variant="small" className="text-muted-foreground block">
                      Small text for captions, hints, and supplementary notes.
                    </Typography>
                  </div>
                  <div className="space-y-1">
                    <Typography variant="h4">Heading 4 Group</Typography>
                    <p className="text-xs text-muted-foreground font-mono m-0">
                      Code snippet: <code className="bg-muted px-1.5 py-0.5 rounded text-foreground">font-mono</code>
                    </p>
                  </div>
                </div>
              </div>
            </Panel>
            <Panel name="Typography / copy & editorial rhythm">
              <div className="space-y-4">
                <Typography variant="lead">
                  Balanced typographic hierarchy establishes structure and reader flow.
                </Typography>
                <Typography variant="p">
                  Every heading variant corresponds to standard HTML heading elements, decoupling document semantics from visual prominence.
                </Typography>
                <blockquote className="border-l-2 border-primary pl-4 italic text-sm text-muted-foreground my-3">
                  &ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;
                </blockquote>
                <Typography variant="small" className="text-muted-foreground block">
                  Captions and auxiliary metadata inherit muted foreground color contracts.
                </Typography>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="02.2" title="Card" description="Surface primitive for grouped information with headers, titles, descriptions, content, and footers.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Card / complete workspace" surface="transparent">
              <Card className="shadow-xs">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>Quarterly workspace</CardTitle>
                    <span className="rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 text-[11px] font-medium">
                      Active
                    </span>
                  </div>
                  <CardDescription>All systems are healthy and reporting on schedule.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-muted-foreground leading-relaxed m-0">
                    The complete composition provides dedicated header, title, description, body content, and action footer slots.
                  </p>
                  <div className="rounded-md border bg-muted/30 p-3 text-xs flex justify-between items-center">
                    <span className="text-muted-foreground">Storage usage</span>
                    <span className="font-semibold text-foreground">12.4 GB / 50 GB</span>
                  </div>
                </CardContent>
                <CardFooter className="gap-2.5 pt-2">
                  <Button size="sm">Open workspace</Button>
                  <Button size="sm" variant="outline">Share</Button>
                </CardFooter>
              </Card>
            </Panel>
            <Panel name="Card / content only" surface="transparent">
              <Card className="shadow-xs">
                <CardHeader>
                  <CardTitle>Quick actions</CardTitle>
                  <CardDescription>Lightweight grouped content without complex nested slots.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground leading-relaxed m-0">
                    Cards adapt cleanly to compact layouts, dashboard widgets, and informational feeds.
                  </p>
                </CardContent>
                <CardFooter className="pt-2">
                  <Button variant="outline" size="sm">Dismiss</Button>
                </CardFooter>
              </Card>
            </Panel>
          </div>
        </Section>

        <Section index="02.3" title="Conversation & Messages" description="Message layouts, message scrollers, and bubble message primitives for chat and activity streams.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Message & Bubble / feed">
              <div className="space-y-4">
                <Message date="2026-09-13" className="justify-center py-1" />
                <div className="flex items-start gap-2.5">
                  <Avatar className="size-8 shrink-0 mt-0.5">
                    <AvatarFallback className="text-xs">AL</AvatarFallback>
                  </Avatar>
                  <div className="space-y-1 max-w-[85%]">
                    <span className="text-xs font-semibold text-muted-foreground">Alex</span>
                    <Bubble variant="received">The latest package release is published and verified.</Bubble>
                    <span className="text-[10px] text-muted-foreground block">10:42 AM</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 ml-auto max-w-[85%]">
                  <span className="text-xs font-semibold text-muted-foreground">You</span>
                  <Bubble variant="sent">Running local verification against all test suites now.</Bubble>
                  <span className="text-[10px] text-muted-foreground block">10:43 AM · Delivered</span>
                </div>
              </div>
            </Panel>
            <Panel name="MessageScroller / container">
              <MessageScroller className="h-64 p-4">
                <div className="space-y-4">
                  <Message date="2026-09-12" className="justify-center py-1" />
                  <div className="space-y-1.5">
                    <span className="text-xs font-medium text-muted-foreground">System</span>
                    <Bubble variant="received">
                      Showcase dependency graph refreshed.
                      <span className="mt-2 block">
                        <Button size="sm" variant="outline" className="h-7 text-xs">
                          View build logs
                        </Button>
                      </span>
                    </Bubble>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-medium text-muted-foreground">CI</span>
                    <Bubble variant="received">65 components verified.</Bubble>
                  </div>
                  <div className="flex flex-col items-end gap-1 ml-auto">
                    <Bubble variant="sent">Deploying showcase to staging.</Bubble>
                  </div>
                </div>
              </MessageScroller>
            </Panel>
          </div>
        </Section>

        <Section index="02.4" title="Items, Markers, and Shortcuts" description="Selectable items, highlighted markers, and keyboard combinations.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Item & Marker / list">
              <div className="space-y-2">
                <Item className="gap-2.5 p-2 rounded-md hover:bg-muted/50 transition-colors">
                  <FileText className="size-4 text-muted-foreground shrink-0" />
                  <span className="text-sm">Release notes with <Marker>v26.9.10</Marker> tag</span>
                </Item>
                <Item className="gap-2.5 p-2 rounded-md hover:bg-muted/50 transition-colors">
                  <FileText className="size-4 text-muted-foreground shrink-0" />
                  <span className="text-sm">Component coverage audit <Marker>100%</Marker></span>
                </Item>
              </div>
            </Panel>
            <Panel name="Kbd & KbdGroup / shortcuts">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 rounded-md bg-background/50 border border-border/40">
                  <span className="text-sm">Search palette</span>
                  <KbdGroup>
                    <Kbd>⌘</Kbd>
                    <Kbd>K</Kbd>
                  </KbdGroup>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md bg-background/50 border border-border/40">
                  <span className="text-sm">Toggle sidebar</span>
                  <KbdGroup>
                    <Kbd>Ctrl</Kbd>
                    <Kbd>B</Kbd>
                  </KbdGroup>
                </div>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="02.5" title="Avatar" description="Profile image representations with initials fallback for reliable rendering.">
          <div className="grid grid-cols-1 gap-6">
            <Panel name="Avatar / variants & sizes">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-foreground block">Individual avatars</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <Avatar className="size-12">
                      <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Sarah" />
                      <AvatarFallback>SC</AvatarFallback>
                    </Avatar>
                    <Avatar className="size-10">
                      <AvatarFallback>MS</AvatarFallback>
                    </Avatar>
                    <Avatar className="size-9">
                      <AvatarFallback><User className="size-4" /></AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-foreground block">Avatar stack</span>
                  <div className="flex items-center -space-x-2.5">
                    <Avatar className="size-9 ring-2 ring-background">
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <Avatar className="size-9 ring-2 ring-background">
                      <AvatarFallback>MS</AvatarFallback>
                    </Avatar>
                    <Avatar className="size-9 ring-2 ring-background">
                      <AvatarFallback>SC</AvatarFallback>
                    </Avatar>
                    <div className="flex size-9 items-center justify-center rounded-full bg-muted text-[11px] font-medium text-muted-foreground ring-2 ring-background">
                      +4
                    </div>
                  </div>
                </div>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="02.6" title="Accordion & Collapsible" description="Expandable vertical content disclosures for FAQs, lists, and collapsible sections.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Accordion / single open">
              <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-sm font-medium">What is @mivama-digital/ui?</AccordionTrigger>
                  <AccordionContent className="text-xs text-muted-foreground leading-relaxed">
                    A centrally maintained shadcn/ui distribution with design tokens and React primitives.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-sm font-medium">How is it synchronized?</AccordionTrigger>
                  <AccordionContent className="text-xs text-muted-foreground leading-relaxed">
                    Showcase sync checks upstream commits and verifies the package against Next.js.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </Panel>
            <Panel name="Collapsible / toggle panel">
              <Collapsible open={collapsibleOpen} onOpenChange={setCollapsibleOpen} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Repository settings</span>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <span>{collapsibleOpen ? "Hide" : "Show"}</span>
                      <ChevronDown className={`size-4 transition-transform ${collapsibleOpen ? "rotate-180" : ""}`} />
                    </Button>
                  </CollapsibleTrigger>
                </div>
                <CollapsibleContent className="rounded-lg border bg-background/50 p-4 text-xs text-muted-foreground space-y-1">
                  <div className="flex justify-between">
                    <span>Upstream branch:</span>
                    <code className="font-mono text-foreground font-semibold">main</code>
                  </div>
                  <div className="flex justify-between">
                    <span>Package scope:</span>
                    <code className="font-mono text-foreground font-semibold">@mivama-digital</code>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </Panel>
          </div>
        </Section>
      </div>
    </main>
  );
}
