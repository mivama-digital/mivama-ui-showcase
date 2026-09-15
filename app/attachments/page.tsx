"use client";

import { AspectRatio, Attachment, Badge, Button, Container } from "@mivabyte/ui";
import {
  Archive,
  CheckCircle2,
  Download,
  Eye,
  FileCode,
  FileText,
  Image as ImageIcon,
  Play,
  Volume2,
} from "lucide-react";

import { PageIntro, Panel, Section } from "../_components/showcase";

export default function AttachmentsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Components / 08"
        title="Attachments"
        count="2 families"
        description="File attachment containers, status cards, and aspect-ratio media wrappers."
      />
      <Container
        gutter={false}
        size="wide"
        className="px-4 py-8 sm:px-6 md:px-12 md:py-12"
      >
        <Section
          index="08.1"
          title="Attachment"
          description="Flexible attachment containers with metadata and download triggers."
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Panel name="Attachment / document card" surface="canvas">
              <div className="w-full max-w-md mx-auto space-y-3">
                <Attachment className="items-center justify-between p-4 shadow-xs">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="size-10 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                      <FileText className="size-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold truncate">brand-guidelines-2026.pdf</p>
                        <Badge variant="secondary" className="text-[10px] h-4 px-1 shrink-0">v3.2</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        4.8 MB · Complete vector design specification
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="size-9 shrink-0 ml-3"
                    aria-label="Download brand guidelines"
                  >
                    <Download className="size-4" />
                  </Button>
                </Attachment>

                <Attachment className="items-center justify-between p-4 shadow-xs">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="size-10 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <Archive className="size-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold truncate">design-tokens-v3.zip</p>
                        <Badge variant="outline" className="text-[10px] h-4 px-1 text-emerald-600 border-emerald-500/30 shrink-0">
                          <CheckCircle2 className="size-3 mr-1" />
                          Validated
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        14.2 MB · JSON & CSS variable exports
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="size-9 shrink-0 ml-3"
                    aria-label="Download design tokens archive"
                  >
                    <Download className="size-4" />
                  </Button>
                </Attachment>
              </div>
            </Panel>

            <Panel name="Attachment / compact preview" surface="canvas">
              <div className="w-full max-w-md mx-auto space-y-3">
                <Attachment className="items-center justify-between p-3 shadow-xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="size-9 rounded-md bg-muted flex items-center justify-center text-foreground shrink-0 overflow-hidden relative">
                      <ImageIcon className="size-4" />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-semibold truncate">hero-banner.webp</p>
                      <p className="text-xs text-muted-foreground truncate">1.2 MB · 2400 × 1350 · WebP</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    <Button variant="ghost" size="sm" className="h-8 px-2.5">
                      <Eye className="size-3.5 mr-1" />
                      View
                    </Button>
                    <Button variant="ghost" size="icon" className="size-8" aria-label="Download image">
                      <Download className="size-3.5" />
                    </Button>
                  </div>
                </Attachment>

                <Attachment className="items-center justify-between p-3 shadow-xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="size-9 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                      <FileCode className="size-4" />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-semibold truncate">tailwind.config.ts</p>
                      <p className="text-xs text-muted-foreground truncate">3.4 KB · TypeScript configuration</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    <Button variant="ghost" size="sm" className="h-8 px-2.5">
                      <Eye className="size-3.5 mr-1" />
                      View
                    </Button>
                    <Button variant="ghost" size="icon" className="size-8" aria-label="Download config">
                      <Download className="size-3.5" />
                    </Button>
                  </div>
                </Attachment>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="08.2"
          title="Aspect Ratio"
          description="Responsive containers maintaining strict proportion ratios."
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Panel name="AspectRatio / 16:9 widescreen" surface="canvas">
              <div className="w-full max-w-lg mx-auto overflow-hidden rounded-xl border border-border shadow-sm bg-background">
                <AspectRatio ratio={16 / 9} className="relative group flex flex-col justify-between overflow-hidden bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 p-4 text-white sm:p-6">
                  <div className="z-10 flex items-center justify-between gap-3">
                    <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-xs font-mono text-[11px]">
                      16:9 Widescreen
                    </Badge>
                    <div className="size-8 rounded-full bg-black/40 backdrop-blur-xs flex items-center justify-center">
                      <Volume2 className="size-4 text-white" />
                    </div>
                  </div>

                  <div className="flex items-center justify-center z-10">
                    <div className="size-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer shadow-lg">
                      <div className="size-10 rounded-full bg-white text-slate-950 flex items-center justify-center pl-0.5">
                        <Play className="size-5 fill-current" />
                      </div>
                    </div>
                  </div>

                  <div className="z-10 flex items-end justify-between">
                    <div>
                      <div className="text-sm font-semibold tracking-tight text-white">Design System Overview</div>
                      <p className="text-xs text-white/70">Mivama component library architecture</p>
                    </div>
                    <span className="text-xs font-mono text-white/80 bg-black/40 px-2 py-0.5 rounded-sm">
                      12:48
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-radial from-transparent to-black/60 pointer-events-none" />
                </AspectRatio>
              </div>
            </Panel>

            <Panel name="AspectRatio / 4:3 standard" surface="canvas">
              <div className="w-full max-w-md mx-auto overflow-hidden rounded-xl border border-border shadow-sm bg-background">
                <AspectRatio ratio={4 / 3} className="relative group flex flex-col overflow-hidden bg-gradient-to-br from-muted via-accent/30 to-muted p-4 sm:p-6">
                  <div className="z-10 flex items-center justify-between gap-3">
                    <Badge variant="outline" className="font-mono text-[11px] bg-background/80 backdrop-blur-xs">
                      4:3 Standard
                    </Badge>
                    <span className="text-xs text-muted-foreground font-medium">Card Graphic</span>
                  </div>

                  <div className="z-10 flex flex-1 items-center justify-center px-4 py-6 text-center">
                    <div className="flex max-w-xs flex-col items-center gap-3">
                      <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <ImageIcon className="size-7" />
                      </div>
                      <div className="text-sm font-semibold text-foreground">Marketing Feature Display</div>
                      <p className="text-xs text-muted-foreground">
                        Balanced proportions for tablet grids and multi-column article features.
                      </p>
                    </div>
                  </div>

                  <div className="z-10 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
                    <span>Resolution: 1024 × 768</span>
                    <span className="font-mono">Ratio 1.33:1</span>
                  </div>
                </AspectRatio>
              </div>
            </Panel>
          </div>
        </Section>
      </Container>
    </main>
  );
}
