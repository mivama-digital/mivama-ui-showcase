import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Switch } from "@mivabyte/ui";
import { BookOpen, Layers, Sparkles } from "lucide-react";

import { PageIntro, Section } from "../_components/showcase";
import { ThemeControls } from "../_components/theme-controls";

const themes = ["product", "editorial", "portal"] as const;
const densities = ["comfortable", "compact"] as const;

const brandColors = [
  { name: "Mivabyte Main", hex: "#0A8EC3", role: "Core Brand / Primary Action", class: "bg-[#0A8EC3] text-[#F8FAFC]" },
  { name: "Midnight", hex: "#080D18", role: "Dark Canvas Background", class: "bg-[#080D18] text-[#F8FAFC]" },
  { name: "Midnight Surface", hex: "#111827", role: "Dark Cards & Overlays", class: "bg-[#111827] text-[#F8FAFC]" },
  { name: "Cyan", hex: "#22D3EE", role: "Primary Interactive Accent", class: "bg-[#22D3EE] text-[#080D18]" },
  { name: "Cyan Dark", hex: "#06B6D4", role: "Supporting Cyan Accent", class: "bg-[#06B6D4] text-[#F8FAFC]" },
  { name: "Azure", hex: "#3B82F6", role: "Supporting Technology Accent", class: "bg-[#3B82F6] text-[#F8FAFC]" },
  { name: "Azure Dark", hex: "#2563EB", role: "Secondary Accent Support", class: "bg-[#2563EB] text-[#F8FAFC]" },
  { name: "Off White", hex: "#F8FAFC", role: "Dark Foreground Text", class: "bg-[#F8FAFC] text-[#080D18] border border-border" },
  { name: "Slate", hex: "#94A3B8", role: "Muted Text & Metadata", class: "bg-[#94A3B8] text-[#080D18]" },
  { name: "Dark Border", hex: "#1E293B", role: "Dark Element Borders", class: "bg-[#1E293B] text-[#F8FAFC]" },
  { name: "Light Background", hex: "#F7F8FA", role: "Light Canvas Background", class: "bg-[#F7F8FA] text-[#080D18] border border-border" },
  { name: "Light Border", hex: "#CBD5E1", role: "Light Element Borders", class: "bg-[#CBD5E1] text-[#080D18]" },
] as const;

export default function ThemesPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Identity / Brand System"
        title="Mivabyte Design Identity"
        count="Midnight · Cyan · Azure"
        description="A recognizable Mivabyte-branded visual identity built on the precision of shadcn/ui. Semantic tokens map directly to Midnight surfaces, Cyan interactions, and Azure supporting accents."
      />
      <div className="px-4 md:px-12 py-4 pb-16 space-y-10">
        {/* Brand System Section */}
        <Section
          index="V3.0"
          title="Canonical brand palette"
          description="The Mivabyte hierarchy: Midnight canvas, Mivabyte Main (#0A8EC3) core brand actions, Cyan (#22D3EE) interactions, and Azure (#3B82F6) supporting depth."
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {brandColors.map((color) => (
              <div key={color.name} className="p-3 rounded-xl border border-border bg-card shadow-xs flex flex-col justify-between">
                <div className={`h-12 w-full rounded-lg ${color.class} flex items-center justify-center font-mono text-xs font-bold shadow-inner`}>
                  {color.hex}
                </div>
                <div className="mt-2.5">
                  <div className="font-semibold text-xs text-foreground tracking-tight">{color.name}</div>
                  <div className="text-[11px] text-muted-foreground leading-tight mt-0.5">{color.role}</div>
                </div>
              </div>
            ))}
            <div className="p-3 rounded-xl border border-border bg-card shadow-xs flex flex-col justify-between">
              <div className="h-12 w-full rounded-lg bg-gradient-to-br from-[#22D3EE] to-[#3B82F6] flex items-center justify-center font-mono text-xs font-bold text-[#080D18] shadow-inner">
                Gradient
              </div>
              <div className="mt-2.5">
                <div className="font-semibold text-xs text-foreground tracking-tight">Primary Gradient</div>
                <div className="text-[11px] text-muted-foreground leading-tight mt-0.5">135° Cyan to Azure</div>
              </div>
            </div>
          </div>
        </Section>

        {/* Live Light vs Dark Preview */}
        <Section
          index="V3.1"
          title="Mivabyte Light & Dark comparison"
          description="Visual parity across interaction states: primary actions in Mivabyte Main (#0A8EC3), neutral secondary surfaces, and clean focus rings."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mivabyte Light Preview */}
            <div className="p-6 rounded-xl border border-[#CBD5E1] bg-[#F7F8FA] text-[#080D18] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#0A8EC3]" />
                  <span className="font-bold text-sm tracking-tight text-[#080D18]">Mivabyte Light</span>
                </div>
                <Badge variant="outline" className="text-[10px] font-mono border-[#CBD5E1] text-[#080D18] bg-white">
                  Canvas: #F7F8FA
                </Badge>
              </div>
              <Card className="border border-[#CBD5E1] bg-white text-[#080D18] shadow-xs">
                <CardHeader className="space-y-1 pb-3">
                  <CardTitle className="text-base font-semibold text-[#080D18]">Workspace Overview</CardTitle>
                  <CardDescription className="text-xs text-[#64748B]">
                    Mivabyte Main (#0A8EC3) delivers accessible contrast on dark & light surfaces.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-xs">
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" className="bg-[#0A8EC3] hover:bg-[#0A8EC3]/90 text-[#F8FAFC]">
                      Primary action
                    </Button>
                    <Button size="sm" variant="outline" className="border-[#CBD5E1] bg-white text-[#080D18] hover:bg-[#eff6ff] hover:text-[#0A8EC3]">
                      Outline
                    </Button>
                    <Button size="sm" variant="secondary" className="bg-[#F1F5F9] text-[#080D18] hover:bg-[#F1F5F9]/80">
                      Neutral
                    </Button>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#CBD5E1]/60">
                    <span className="text-xs text-[#64748B]">Telemetry active</span>
                    <Switch aria-label="Telemetry active (light mode)" defaultChecked className="data-[state=checked]:bg-[#0A8EC3]" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Mivabyte Dark Preview */}
            <div className="p-6 rounded-xl border border-[#1E293B] bg-[#080D18] text-[#F8FAFC] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#0A8EC3]" />
                  <span className="font-bold text-sm tracking-tight text-[#F8FAFC]">Mivabyte Dark</span>
                </div>
                <Badge variant="outline" className="text-[10px] font-mono border-[#1E293B] text-[#F8FAFC] bg-[#111827]">
                  Canvas: #080D18
                </Badge>
              </div>
              <Card className="border border-[#1E293B] bg-[#111827] text-[#F8FAFC] shadow-xs">
                <CardHeader className="space-y-1 pb-3">
                  <CardTitle className="text-base font-semibold text-[#F8FAFC]">Technical Control Plane</CardTitle>
                  <CardDescription className="text-xs text-[#94A3B8]">
                    Midnight Surface (#111827) provides deep technical elevation, anchored by Mivabyte Main (#0A8EC3) actions and Cyan (#22D3EE) accents.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-xs">
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" className="bg-[#0A8EC3] hover:bg-[#0A8EC3]/90 text-[#F8FAFC] font-semibold">
                      Primary action
                    </Button>
                    <Button size="sm" variant="outline" className="border-[#1E293B] text-[#F8FAFC] hover:bg-[#15272e] hover:text-[#22D3EE]">
                      Outline
                    </Button>
                    <Button size="sm" variant="secondary" className="bg-[#1E293B] text-[#F8FAFC] hover:bg-[#1E293B]/80">
                      Neutral
                    </Button>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#1E293B]">
                    <span className="text-xs text-[#94A3B8]">Telemetry active</span>
                    <Switch aria-label="Telemetry active (dark mode)" defaultChecked className="data-[state=checked]:bg-[#0A8EC3]" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Section>

        {/* Existing Theme Contract Controls */}
        <Section
          index="V3.2"
          title="Document contract"
          description="Change the attributes on the document root. Product and comfortable are the stable defaults."
        >
          <div className="grid gap-4 p-6 border border-border rounded-xl bg-card shadow-xs">
            <ThemeControls />
            <code className="overflow-x-auto p-3.5 rounded-lg bg-muted text-xs font-mono block border border-border/60">
              {'<html data-mivabyte-theme="product" data-density="comfortable">'}
            </code>
            <p className="text-xs text-muted-foreground leading-relaxed m-0">
              Keep <code>className=&quot;dark&quot;</code> independent. Because the contract lives on{" "}
              <code>html</code>, content rendered through a portal uses the same active tokens.
            </p>
          </div>
        </Section>

        <Section
          index="V3.3"
          title="Theme matrix"
          description="Each theme is shown at both supported densities without component-level spacing overrides."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {themes.flatMap((theme) =>
              densities.map((density) => (
                <article
                  className="min-w-0 p-5 border border-border rounded-xl bg-background text-foreground shadow-xs transition-shadow hover:shadow-md"
                  data-density={density}
                  data-mivabyte-theme={theme}
                  key={`${theme}-${density}`}
                >
                  <div className="flex justify-between items-center gap-4 mb-4 text-xs font-semibold capitalize">
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-primary" />
                      <span className="tracking-tight">{theme} Theme</span>
                    </div>
                    <Badge variant={density === "compact" ? "secondary" : "outline"} className="font-mono text-[10px]">
                      {density}
                    </Badge>
                  </div>
                  <Card className="border border-border/80 shadow-xs">
                    <CardHeader className="space-y-1">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-semibold">
                          {theme === "product"
                            ? "Product workspace"
                            : theme === "editorial"
                            ? "Editorial story"
                            : "Client portal"}
                        </CardTitle>
                        {theme === "product" ? (
                          <Layers className="size-4 text-muted-foreground" />
                        ) : theme === "editorial" ? (
                          <BookOpen className="size-4 text-muted-foreground" />
                        ) : (
                          <Sparkles className="size-4 text-muted-foreground" />
                        )}
                      </div>
                      <CardDescription className="text-xs">
                        {theme === "product"
                          ? "Engineered for high data density and task workflows."
                          : theme === "editorial"
                          ? "Optimized for visual storytelling and narrative cadence."
                          : "Curated for high-trust executive and client interactions."}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-xs text-muted-foreground leading-relaxed">
                      Cards, form inputs, and buttons inherit the container theme tokens (border-radius, typography scale, surface elevations) dynamically.
                    </CardContent>
                    <CardFooter className="flex items-center gap-2.5 pt-2">
                      <Button size="sm">Primary action</Button>
                      <Button size="sm" variant="outline">Secondary</Button>
                    </CardFooter>
                  </Card>
                </article>
              ))
            )}
          </div>
        </Section>
      </div>
    </main>
  );
}
