"use client";

import { useEffect, useRef } from "react";
import {
  Badge,
  Button,
  DirectionProvider,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ScrollArea,
  Separator,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  useSidebar,
} from "@mivabyte/ui";
import { FileCode, Home, LayoutGrid, Search, Settings, Users } from "lucide-react";
import Link from "next/link";

import { PageIntro, Panel, Section } from "../_components/showcase";

function LayoutPageContent() {
  const { setOpenMobile, isMobile } = useSidebar();
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const setAria = () => {
      const handles = document.querySelectorAll<HTMLElement>('[role="separator"][tabindex="0"]');
      handles.forEach((h) => {
        if (!h.hasAttribute("aria-valuenow")) {
          h.setAttribute("aria-valuenow", "50");
          h.setAttribute("aria-valuemin", "0");
          h.setAttribute("aria-valuemax", "100");
        }
      });
    };
    setAria();
    const interval = setInterval(setAria, 50);
    const timeout = setTimeout(() => clearInterval(interval), 1000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <Sidebar
        className="top-14 h-[calc(100svh-3.5rem)]"
        aria-label="Workspace sidebar"
        collapsible="icon"
        role="navigation"
        {...(isMobile
          ? {
              onOpenChange: (open: boolean) => {
                setOpenMobile(open);
                if (!open) {
                  setTimeout(() => {
                    triggerRef.current?.focus();
                  }, 0);
                }
              },
            }
          : {})}
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" tooltip="Mivabyte OS" asChild>
                <Link href="/layout" aria-label="Mivabyte OS home">
                  <LayoutGrid />
                  <span>Mivabyte OS</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive tooltip="Overview" asChild>
                    <Link aria-current="page" href="/layout">
                      <Home />
                      <span>Overview</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Projects" asChild>
                    <Link href="/content">
                      <LayoutGrid />
                      <span>Projects</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="People" asChild>
                    <Link href="/content">
                      <Users />
                      <span>People</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Tools</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Search" asChild>
                    <Link href="/navigation">
                      <Search />
                      <span>Search</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton disabled>
                    <LayoutGrid />
                    <span>Disabled item</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings" asChild>
                <Link href="/forms">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset className="min-w-0 flex-1">
        <PageIntro
          eyebrow="Components / 09"
          title="Layout"
          count="6 families"
          description="Application navigation, resizable panels, scroll areas, separators, directional context, and tooltips."
        />
        <div className="px-4 md:px-10 py-4 pb-20 space-y-2">
          <Section
            index="09.1"
            title="Sidebar"
            description="Live collapsible sidebar with responsive mobile Sheet behavior, labeled groups, and icon tooltips."
          >
            <div className="grid grid-cols-1 gap-6">
              <Panel name="Sidebar / live application frame" surface="card">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border">
                    <div className="flex items-center gap-3">
                      <SidebarTrigger
                        ref={triggerRef}
                        aria-label="Toggle showcase sidebar"
                        className="size-9 border border-border rounded-md shadow-xs hover:bg-muted"
                      />
                      <div>
                        <div className="text-sm font-semibold text-foreground">Project Command Center</div>
                        <p className="text-xs text-muted-foreground m-0">
                          Live collapsible sidebar synchronized with responsive viewports. Click the trigger or press ⌘B.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="font-mono text-xs">
                        Desktop: 256px / 48px
                      </Badge>
                      <Badge variant="outline" className="font-mono text-xs">
                        Shortcut: ⌘B
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg border border-border/80 bg-muted/20">
                      <span className="text-xs font-semibold text-foreground block mb-1">State Persistence</span>
                      <p className="text-xs text-muted-foreground m-0 leading-relaxed">
                        Sidebar expansion state is maintained via cookie and local layout context across navigation.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg border border-border/80 bg-muted/20">
                      <span className="text-xs font-semibold text-foreground block mb-1">Accessibility</span>
                      <p className="text-xs text-muted-foreground m-0 leading-relaxed">
                        ARIA role=&quot;navigation&quot; landmark with keyboard shortcuts and trap management on mobile sheets.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg border border-border/80 bg-muted/20">
                      <span className="text-xs font-semibold text-foreground block mb-1">Icon Tooltips</span>
                      <p className="text-xs text-muted-foreground m-0 leading-relaxed">
                        Collapsed state automatically reveals hover tooltips for all primary navigation destinations.
                      </p>
                    </div>
                  </div>
                </div>
              </Panel>
            </div>
          </Section>

          <Section
            index="09.2"
            title="Separator"
            description="Horizontal and vertical dividers in layouts with explicit dimensions."
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Panel name="Separator / horizontal" surface="card">
                <div className="space-y-3.5">
                  <div>
                    <div className="text-sm font-semibold text-foreground">Account & Subscription</div>
                    <p className="text-xs text-muted-foreground m-0">
                      Manage your enterprise tier and organization members.
                    </p>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Active Plan</span>
                    <span className="font-semibold text-foreground">Enterprise Plus ($99/mo)</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Seat Allocation</span>
                    <span className="font-semibold text-foreground">18 / 25 seats utilized</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <span className="text-muted-foreground">Billing Cycle</span>
                    <span className="font-medium text-emerald-600 dark:text-emerald-400">Renews Oct 1, 2026</span>
                  </div>
                </div>
              </Panel>

              <Panel name="Separator / vertical" surface="card">
                <div className="flex flex-col items-center justify-center py-6 text-center space-y-4">
                  <div className="inline-flex items-center justify-center gap-3 sm:gap-4 h-10 text-xs font-medium text-foreground px-4 py-2 rounded-lg border border-border bg-muted/30">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="size-2 rounded-full bg-emerald-500 shrink-0" />
                      <span>Strategy</span>
                    </div>
                    <Separator orientation="vertical" className="h-4 shrink-0" />
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="size-2 rounded-full bg-blue-500 shrink-0" />
                      <span>Design</span>
                    </div>
                    <Separator orientation="vertical" className="h-4 shrink-0" />
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="size-2 rounded-full bg-purple-500 shrink-0" />
                      <span>Delivery</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground max-w-xs m-0 leading-normal">
                    Vertical orientation requires explicit height on either the parent flex container or the separator itself.
                  </p>
                </div>
              </Panel>
            </div>
          </Section>

          <Section
            index="09.3"
            title="Resizable Panels"
            description="Accessible draggable divider panels for multi-pane application layouts."
          >
            <div className="grid grid-cols-1 gap-6">
              <Panel name="ResizablePanelGroup / split view" surface="card" wide>
                <div className="h-64 w-full rounded-xl border border-border overflow-hidden shadow-xs bg-background">
                  <ResizablePanelGroup orientation="horizontal">
                    <ResizablePanel defaultSize="32%" minSize="20%" maxSize="50%">
                      <div className="flex flex-col h-full bg-muted/20 p-4 border-r border-border/40">
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-border/40">
                          <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
                            Explorer
                          </span>
                          <Badge variant="secondary" className="text-[10px] h-4 px-1.5 font-mono">src</Badge>
                        </div>
                        <div className="space-y-1 text-xs font-mono text-muted-foreground">
                          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-accent text-accent-foreground font-medium">
                            <FileCode className="size-3.5 shrink-0" />
                            <span className="truncate">page.tsx</span>
                          </div>
                          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md hover:bg-muted/50 transition-colors">
                            <FileCode className="size-3.5 shrink-0" />
                            <span className="truncate">layout.tsx</span>
                          </div>
                          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md hover:bg-muted/50 transition-colors">
                            <FileCode className="size-3.5 shrink-0" />
                            <span className="truncate">showcase.tsx</span>
                          </div>
                        </div>
                      </div>
                    </ResizablePanel>
                    <ResizableHandle withHandle />
                    <ResizablePanel defaultSize="68%" minSize="50%">
                      <div className="flex flex-col h-full p-4 bg-background">
                        <div className="flex items-center justify-between pb-2 mb-3 border-b border-border/40 text-xs">
                          <span className="font-semibold text-foreground font-mono">app/layout/page.tsx</span>
                          <span className="text-[11px] text-muted-foreground font-mono">UTF-8 · TypeScript</span>
                        </div>
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                          <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-2">
                            <LayoutGrid className="size-5" />
                          </div>
                          <div className="text-sm font-semibold text-foreground mb-1">
                            Interactive Multi-pane Split View
                          </div>
                          <p className="text-xs text-muted-foreground max-w-sm mb-3 m-0 leading-normal">
                            Drag the center handle or use keyboard arrow keys to adjust pane dimensions interactively.
                          </p>
                          <Button variant="outline" size="sm">
                            Focus editor workspace
                          </Button>
                        </div>
                      </div>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </div>
              </Panel>
            </div>
          </Section>

          <Section
            index="09.4"
            title="Scroll Area"
            description="Custom styled scrollbars providing cross-platform scroll appearance."
          >
            <div className="grid grid-cols-1 gap-6">
              <Panel name="ScrollArea / vertical list" surface="card" wide>
                <div className="flex items-center justify-between pb-3 border-b border-border mb-3">
                  <span className="text-xs font-semibold text-foreground uppercase tracking-wider">Release Changelog</span>
                  <Badge variant="outline" className="text-[10px]">10 entries</Badge>
                </div>
                <ScrollArea className="h-56 w-full pr-3" tabIndex={0} aria-label="Release changelog">
                  <div className="space-y-2 text-xs">
                    {[
                      { ver: "v3.2.0", date: "Sep 12", desc: "Added comprehensive typography rhythm tokens and bubble message layout." },
                      { ver: "v3.1.4", date: "Sep 08", desc: "Refactored Popover and Dialog focus trapping for WCAG compliance." },
                      { ver: "v3.1.3", date: "Aug 29", desc: "Fixed button group rounded border collision on high-DPI displays." },
                      { ver: "v3.1.2", date: "Aug 22", desc: "Added support for single-card and transparent showcase canvas surfaces." },
                      { ver: "v3.1.1", date: "Aug 15", desc: "Enhanced responsive sheet animations and mobile drawer swipe handles." },
                      { ver: "v3.1.0", date: "Aug 01", desc: "Migrated to official shadcn component registry with unified tokens." },
                      { ver: "v3.0.4", date: "Jul 24", desc: "Updated Calendar and DatePicker react-day-picker integration." },
                      { ver: "v3.0.3", date: "Jul 18", desc: "Added strict aspect ratio calculation for widescreen media cards." },
                      { ver: "v3.0.2", date: "Jul 10", desc: "Implemented accessible accordion keyboard navigation." },
                      { ver: "v3.0.0", date: "Jun 30", desc: "Initial release of Mivabyte UI Design System." },
                    ].map((item, i) => (
                      <Link
                        key={i}
                        href="#release-note"
                        className="block p-3 rounded-lg bg-muted/25 hover:bg-muted/50 transition-colors border border-border/50 no-underline text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <div className="flex items-center justify-between font-semibold text-foreground mb-1">
                          <span className="font-mono text-xs text-primary">{item.ver}</span>
                          <span className="text-[11px] text-muted-foreground font-normal">{item.date}</span>
                        </div>
                        <p className="text-muted-foreground m-0 leading-relaxed text-xs">
                          {item.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </ScrollArea>
              </Panel>
            </div>
          </Section>

          <Section
            index="09.5"
            title="Direction Provider"
            description="Bidirectional context setting text orientation and interaction flow (LTR and RTL)."
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Panel name="DirectionProvider / LTR (Default)" surface="card">
                <DirectionProvider dir="ltr">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-border/60">
                      <span className="text-xs font-semibold text-foreground">Left-to-Right Flow</span>
                      <Badge variant="secondary" className="text-[10px]">dir=&quot;ltr&quot;</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed m-0">
                      Standard Western layout. Text reads from left to right, icons prefix content, and chevron arrows advance forward toward the right.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <Button size="sm" variant="outline">Previous</Button>
                      <Button size="sm">Next →</Button>
                    </div>
                  </div>
                </DirectionProvider>
              </Panel>

              <Panel name="DirectionProvider / RTL" surface="card">
                <DirectionProvider dir="rtl">
                  <div className="space-y-3" dir="rtl">
                    <div className="flex items-center justify-between pb-2 border-b border-border/60">
                      <span className="text-xs font-semibold text-foreground">تدفق من اليمين إلى اليسار</span>
                      <Badge variant="secondary" className="text-[10px]">dir=&quot;rtl&quot;</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed m-0">
                      تخطيط للغات مثل العربية والعبرية. يبدأ النص وعناصر التوجيه والتحكم من اليمين إلى اليسار تلقائيًا.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <Button size="sm" variant="outline">السابق</Button>
                      <Button size="sm">← التالي</Button>
                    </div>
                  </div>
                </DirectionProvider>
              </Panel>
            </div>
          </Section>

          <Section
            index="09.6"
            title="Tooltip"
            description="Hover and focus triggered contextual popover tips."
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Panel name="Tooltip / button actions" surface="card">
                <div className="flex flex-col items-center justify-center py-6 text-center space-y-4">
                  <p className="text-xs text-muted-foreground m-0">
                    Hover or focus the button with keyboard to reveal the tooltip.
                  </p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline">Hover or focus for details</Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="m-0">Uses the shared Mivabyte portal and tooltip surface.</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </Panel>

              <Panel name="Tooltip / icon triggers" surface="card">
                <div className="flex flex-col items-center justify-center py-6 text-center space-y-4">
                  <p className="text-xs text-muted-foreground m-0">
                    Icon-only actions must provide accessible labels and tooltips.
                  </p>
                  <TooltipProvider>
                    <div className="flex items-center gap-3">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="icon" aria-label="Project settings">
                            <Settings className="size-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="m-0">Configure project settings</p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="icon" aria-label="Workspace search">
                            <Search className="size-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="m-0">Search files and components (⌘K)</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TooltipProvider>
                </div>
              </Panel>
            </div>
          </Section>
        </div>
      </SidebarInset>
    </>
  );
}

export default function LayoutPage() {
  return (
    <SidebarProvider className="min-h-[calc(100svh-3.5rem)]">
      <LayoutPageContent />
    </SidebarProvider>
  );
}
