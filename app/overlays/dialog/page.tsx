"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@mivama/ui";
import {
  AlertTriangle,
  CalendarDays,
  Info,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from "lucide-react";

import { PageIntro, Panel, Section } from "../../_components/showcase";

export default function DialogPage() {
  const [controlledOpen, setControlledOpen] = useState(false);

  return (
    <main>
      <PageIntro
        eyebrow="Components / 06"
        title="Dialog"
        count="4 families"
        description="Modal dialogs, alert confirmations, popovers, and contextual hover cards with focus management."
      />
      <div className="px-4 md:px-12 py-4 pb-16">
        <Section
          index="06.1"
          title="Dialog composition"
          description="Default, footer-close, destructive, and controlled dialog examples."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="Dialog / form" surface="canvas">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Sparkles className="size-6" />
                </div>
                <div className="text-sm font-semibold mb-1 text-foreground">Collaborative workspace</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-5">
                  Launch the modal dialog to invite team members with specific workspace permissions.
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Sparkles className="size-4 mr-2" />
                      Invite collaborators
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Invite collaborators</DialogTitle>
                      <DialogDescription>
                        Add people to this workspace. They will receive an email invitation.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-2">
                      <label className="grid gap-2 text-xs font-semibold">
                        Email address
                        <Input type="email" placeholder="name@company.com" autoFocus={false} />
                      </label>
                      <p className="text-[11px] text-muted-foreground mt-2">
                        Teammates with this email domain will immediately receive editor access.
                      </p>
                    </div>
                    <DialogFooter className="gap-2 sm:gap-0 mt-4">
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button>Send invitation</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </Panel>

            <Panel name="Dialog / footer close" surface="canvas">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="size-12 rounded-full bg-muted text-muted-foreground flex items-center justify-center mb-4">
                  <SlidersHorizontal className="size-6" />
                </div>
                <div className="text-sm font-semibold mb-1 text-foreground">Preferences modal</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-5">
                  Modal dialog using structured header copy and explicit confirmation in the footer.
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Footer close button</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Close from the footer</DialogTitle>
                      <DialogDescription>
                        Modal with structured header and action footer.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 text-xs text-muted-foreground leading-relaxed">
                      All configuration parameters have been synchronized with your local development environment. Click Save changes below to persist.
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button>Save changes</Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </Panel>

            <Panel name="Dialog / destructive" surface="canvas">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="size-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mb-4">
                  <Trash2 className="size-6" />
                </div>
                <div className="text-sm font-semibold mb-1 text-foreground">Destructive actions</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-5">
                  Explicit destructive confirmation dialog to prevent accidental deletion.
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="destructive">
                      <Trash2 className="size-4 mr-2" />
                      Delete project
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Delete this project?</DialogTitle>
                      <DialogDescription>
                        This action cannot be undone. All associated files will be removed.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="p-3 my-2 rounded-md bg-destructive/10 border border-destructive/20 text-destructive text-xs leading-relaxed flex items-start gap-2.5">
                      <AlertTriangle className="size-4 shrink-0 mt-0.5" />
                      <span>This will permanently revoke API tokens and destroy deployment snapshots.</span>
                    </div>
                    <DialogFooter className="gap-2 sm:gap-0 mt-4">
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button variant="destructive">Delete permanently</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </Panel>

            <Panel name="Dialog / controlled" surface="canvas">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant={controlledOpen ? "default" : "secondary"}>
                    {controlledOpen ? "Open state" : "Closed state"}
                  </Badge>
                </div>
                <div className="text-sm font-semibold mb-1 text-foreground">Controlled open state</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-5">
                  Synchronize dialog visibility with custom external application state triggers.
                </p>
                <Dialog open={controlledOpen} onOpenChange={setControlledOpen}>
                  <DialogTrigger asChild>
                    <Button variant="secondary">Open controlled dialog</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Controlled state</DialogTitle>
                      <DialogDescription>
                        React state owns this dialog&apos;s open value.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 text-xs text-muted-foreground">
                      This dialog is fully managed by the <code>useControlledOpen</code> React hook. You can dismiss it with Escape, backdrop click, or the action below.
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setControlledOpen(false)}>
                        Close with state
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="06.2"
          title="Alert Dialog"
          description="Critical confirmation prompts requiring explicit acknowledgement."
        >
          <div className="grid grid-cols-1 gap-4">
            <Panel name="AlertDialog / confirmation" surface="canvas">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="size-12 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                  <AlertTriangle className="size-6" />
                </div>
                <div className="text-sm font-semibold mb-1 text-foreground">Security token revocation</div>
                <p className="text-xs text-muted-foreground max-w-sm mb-5">
                  Alert dialogs intercept keyboard focus and require explicit user cancellation or confirmation before closing.
                </p>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline">Open alert confirmation</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="sm:max-w-md">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action will revoke all active session tokens immediately.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="py-2 text-xs text-muted-foreground leading-relaxed">
                      All connected client devices and CI/CD pipelines will be required to re-authenticate with 2FA verification.
                    </div>
                    <AlertDialogFooter className="gap-2 sm:gap-0 mt-4">
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="06.3"
          title="Popover & Hover Card"
          description="Click-triggered rich popovers and pointer-hover preview cards."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="Popover / settings" surface="canvas">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="text-sm font-semibold mb-1 text-foreground">Element layout inspector</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-5">
                  Click to open contextual settings panel positioned dynamically around the anchor.
                </p>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">Open popover</Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-4">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <div className="text-sm font-semibold leading-none text-foreground">Dimensions</div>
                        <p className="text-xs text-muted-foreground">
                          Set the width and max-height for the canvas layer.
                        </p>
                      </div>
                      <div className="space-y-3 pt-1">
                        <div className="grid grid-cols-3 items-center gap-2">
                          <Label htmlFor="pop-width" className="text-xs">Width</Label>
                          <Input id="pop-width" defaultValue="100%" className="col-span-2 h-8 text-xs" />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-2">
                          <Label htmlFor="pop-max-w" className="text-xs">Max width</Label>
                          <Input id="pop-max-w" defaultValue="1200px" className="col-span-2 h-8 text-xs" />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-2">
                          <Label htmlFor="pop-height" className="text-xs">Height</Label>
                          <Input id="pop-height" defaultValue="auto" className="col-span-2 h-8 text-xs" />
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </Panel>

            <Panel name="HoverCard / user preview" surface="canvas">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="text-sm font-semibold mb-1 text-foreground">Author preview card</div>
                <p className="text-xs text-muted-foreground max-w-xs mb-5">
                  Hover over the anchor link to reveal an elevated contextual profile summary.
                </p>
                <HoverCard>
                  <HoverCardTrigger asChild>
                    <Button variant="link" className="gap-1.5 p-0 text-sm font-semibold text-primary">
                      <Info className="size-4" />
                      @mivama-digital
                    </Button>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-80 p-4">
                    <div className="flex gap-4">
                      <Avatar className="size-10 shrink-0">
                        <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Mivama" />
                        <AvatarFallback className="text-xs font-semibold">MD</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1.5 text-left">
                        <div className="flex items-center gap-1.5">
                          <div className="text-sm font-semibold leading-none">@mivama-digital</div>
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 font-mono">Pro</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Shared design tokens, UI primitives, and full shadcn catalog parity.
                        </p>
                        <div className="flex items-center gap-1 text-[11px] text-muted-foreground pt-1.5">
                          <CalendarDays className="size-3.5" />
                          <span>Joined February 2024</span>
                        </div>
                      </div>
                    </div>
                  </HoverCardContent>
                </HoverCard>
              </div>
            </Panel>
          </div>
        </Section>
      </div>
    </main>
  );
}

