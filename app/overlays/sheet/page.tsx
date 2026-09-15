"use client";

import { useState } from "react";
import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Switch,
} from "@mivabyte/ui";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  Copy,
  CreditCard,
  LifeBuoy,
  LogOut,
  Minus,
  MoreVertical,
  PanelRightOpen,
  Plus,
  Settings,
  ShieldCheck,
  User,
} from "lucide-react";

import { PageIntro, Panel, Section } from "../../_components/showcase";

const sheets = [
  { side: "top", icon: ArrowUp, description: "System status and broadcast banner overlay." },
  { side: "right", icon: ArrowRight, description: "Standard slide-over drawer for configurations and filters." },
  { side: "bottom", icon: ArrowDown, description: "Compact bottom console for contextual diagnostics." },
  { side: "left", icon: ArrowLeft, description: "Collapsible navigation drawer for application routing." },
] as const;

export default function SheetPage() {
  const [goal, setGoal] = useState(10000);

  return (
    <main>
      <PageIntro
        eyebrow="Components / 07"
        title="Sheet & Menus"
        count="4 families"
        description="Directional sliding sheet panels, bottom drawers, action dropdowns, and contextual right-click menus."
      />
      <div className="px-4 md:px-12 py-4 pb-16">
        <Section
          index="07.1"
          title="Sheet sides"
          description="Top, right, bottom, and left placements use direction-specific sliding transitions."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sheets.map(({ side, icon: Icon, description }) => (
              <Panel name={`Sheet / ${side}`} key={side} surface="canvas">
                <div className="flex flex-col items-center justify-center p-6 text-center">
                  <div className="size-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground mb-3">
                    <Icon className="size-5" />
                  </div>
                  <div className="text-sm font-semibold capitalize mb-1 text-foreground">{side} edge placement</div>
                  <p className="text-xs text-muted-foreground max-w-xs mb-4">{description}</p>
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline">
                        <Icon className="size-4 mr-1.5" />
                        Open {side}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side={side} className={side === "top" || side === "bottom" ? "h-auto max-h-[80vh]" : "sm:max-w-md"}>
                      <SheetHeader>
                        <SheetTitle>{side[0].toUpperCase() + side.slice(1)} sheet</SheetTitle>
                        <SheetDescription>
                          This panel enters from the {side} edge of the viewport.
                        </SheetDescription>
                      </SheetHeader>
                      <div className="space-y-4 py-4 px-1">
                        <div className="rounded-lg border border-border p-3.5 space-y-3">
                          <div className="flex items-center justify-between gap-4">
                            <div className="space-y-0.5">
                              <label htmlFor={`switch-email-${side}`} className="text-xs font-semibold text-foreground cursor-pointer">
                                Email alerts
                              </label>
                              <p className="text-[11px] text-muted-foreground">
                                Receive notifications about deployment events.
                              </p>
                            </div>
                            <Switch id={`switch-email-${side}`} aria-label="Email alerts" defaultChecked />
                          </div>
                          <div className="h-px bg-border" />
                          <div className="flex items-center justify-between gap-4">
                            <div className="space-y-0.5">
                              <label htmlFor={`switch-quiet-${side}`} className="text-xs font-semibold text-foreground cursor-pointer">
                                Quiet mode
                              </label>
                              <p className="text-[11px] text-muted-foreground">
                                Pause sound effects and push badge reminders.
                              </p>
                            </div>
                            <Switch id={`switch-quiet-${side}`} aria-label="Quiet mode" />
                          </div>
                        </div>
                      </div>
                      <SheetFooter className="gap-2 sm:gap-0 mt-4">
                        <SheetClose asChild>
                          <Button>Save settings</Button>
                        </SheetClose>
                      </SheetFooter>
                    </SheetContent>
                  </Sheet>
                </div>
              </Panel>
            ))}

            <Panel name="Sheet / explicit close" surface="canvas">
              <div className="flex flex-col items-center justify-center p-6 text-center">
                <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <PanelRightOpen className="size-5" />
                </div>
                <div className="text-sm font-semibold mb-1 text-foreground">Strict close control</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-4">
                  Dismissal controlled through action footer triggers with explicit status feedback.
                </p>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button>Explicit close only</Button>
                  </SheetTrigger>
                  <SheetContent className="sm:max-w-md">
                    <SheetHeader>
                      <SheetTitle>Explicit close control</SheetTitle>
                      <SheetDescription>Explicit close button in footer.</SheetDescription>
                    </SheetHeader>
                    <div className="py-6 space-y-3 text-xs text-muted-foreground leading-relaxed">
                      <p>
                        This sheet instance demonstrates an explicit completion workflow where modifications must either be committed or explicitly abandoned.
                      </p>
                      <div className="p-3 rounded-md bg-muted/60 border border-border">
                        <span className="font-semibold text-foreground block mb-1">Session checkpoint</span>
                        All working changes have been staged to your active local draft.
                      </div>
                    </div>
                    <SheetFooter>
                      <SheetClose asChild>
                        <Button variant="outline">Close sheet</Button>
                      </SheetClose>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="07.2"
          title="Drawer"
          description="Bottom sliding drawer optimized for mobile interactions and gesture dismissal."
        >
          <div className="grid grid-cols-1 gap-4">
            <Panel name="Drawer / bottom drawer" surface="canvas">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Activity className="size-6" />
                </div>
                <div className="text-sm font-semibold mb-1 text-foreground">Activity goal tracker</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-5">
                  Mobile-first bottom drawer with gesture handle and animated number adjustments.
                </p>
                <Drawer>
                  <DrawerTrigger asChild>
                    <Button variant="outline">Open drawer</Button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <div className="mx-auto w-full max-w-sm">
                      <DrawerHeader className="text-center">
                        <DrawerTitle>Set daily activity goal</DrawerTitle>
                        <DrawerDescription>
                          Adjust your daily steps and active calories target.
                        </DrawerDescription>
                      </DrawerHeader>
                      <div className="p-6 pb-2 text-center">
                        <div className="flex items-center justify-center space-x-4">
                          <Button
                            variant="outline"
                            size="icon"
                            className="size-8 rounded-full shrink-0"
                            onClick={() => setGoal(Math.max(2000, goal - 500))}
                            disabled={goal <= 2000}
                          >
                            <Minus className="size-4" />
                            <span className="sr-only">Decrease</span>
                          </Button>
                          <div className="flex-1 text-center">
                            <div className="text-6xl font-bold tracking-tighter">
                              {goal.toLocaleString()}
                            </div>
                            <div className="text-[0.70rem] uppercase text-muted-foreground mt-1">
                              Steps / day
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="icon"
                            className="size-8 rounded-full shrink-0"
                            onClick={() => setGoal(Math.min(30000, goal + 500))}
                            disabled={goal >= 30000}
                          >
                            <Plus className="size-4" />
                            <span className="sr-only">Increase</span>
                          </Button>
                        </div>
                      </div>
                      <DrawerFooter className="pt-4">
                        <Button>Submit</Button>
                        <DrawerClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DrawerClose>
                      </DrawerFooter>
                    </div>
                  </DrawerContent>
                </Drawer>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="07.3"
          title="Dropdown Menu & Context Menu"
          description="Action menus triggered by button click or pointer secondary right-click."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="DropdownMenu / actions" surface="canvas">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="text-sm font-semibold mb-1 text-foreground">Account & actions menu</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-5">
                  Click to open structured dropdown with icon actions, groups, and keyboard shortcuts.
                </p>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      <MoreVertical className="size-4 mr-1.5" />
                      Options
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <User className="size-4 mr-2" />
                        <span>Profile</span>
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <CreditCard className="size-4 mr-2" />
                        <span>Billing</span>
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="size-4 mr-2" />
                        <span>Settings</span>
                        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <LifeBuoy className="size-4 mr-2" />
                      <span>Support</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive focus:text-destructive">
                      <LogOut className="size-4 mr-2" />
                      <span>Log out</span>
                      <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </Panel>

            <Panel name="ContextMenu / right click surface" surface="canvas">
              <div className="flex flex-col items-center justify-center p-6 text-center">
                <div className="text-sm font-semibold mb-1 text-foreground">Secondary click canvas</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-4">
                  Right-click anywhere inside the interactive card to trigger the contextual menu.
                </p>
                <ContextMenu>
                  <ContextMenuTrigger className="flex flex-col items-center justify-center w-full h-36 rounded-lg border-2 border-dashed border-border bg-background hover:bg-muted/40 transition-colors cursor-context-menu p-4">
                    <ShieldCheck className="size-7 text-muted-foreground mb-2" />
                    <span className="text-xs font-semibold text-foreground">
                      Right-click anywhere here
                    </span>
                    <span className="text-[11px] text-muted-foreground mt-0.5">
                      Opens custom browser context menu
                    </span>
                  </ContextMenuTrigger>
                  <ContextMenuContent className="w-64">
                    <ContextMenuLabel>Page Actions</ContextMenuLabel>
                    <ContextMenuSeparator />
                    <ContextMenuItem inset>
                      Back
                      <ContextMenuShortcut>⌘[</ContextMenuShortcut>
                    </ContextMenuItem>
                    <ContextMenuItem inset disabled>
                      Forward
                      <ContextMenuShortcut>⌘]</ContextMenuShortcut>
                    </ContextMenuItem>
                    <ContextMenuItem inset>
                      Reload
                      <ContextMenuShortcut>⌘R</ContextMenuShortcut>
                    </ContextMenuItem>
                    <ContextMenuSeparator />
                    <ContextMenuItem inset>
                      <Bookmark className="size-4 mr-2" />
                      Bookmark Page
                      <ContextMenuShortcut>⌘D</ContextMenuShortcut>
                    </ContextMenuItem>
                    <ContextMenuItem inset>
                      <Copy className="size-4 mr-2" />
                      Copy Link
                    </ContextMenuItem>
                    <ContextMenuSeparator />
                    <ContextMenuItem inset>
                      Inspect
                      <ContextMenuShortcut>⌥⌘I</ContextMenuShortcut>
                    </ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>
              </div>
            </Panel>
          </div>
        </Section>
      </div>
    </main>
  );
}

