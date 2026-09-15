"use client";

import {
  Alert, AlertDescription, AlertTitle, Button,
  Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,
  Progress, Separator, Skeleton, Spinner, Toast, toast,
} from "@mivabyte/ui";
import { CircleAlert, Info, Inbox } from "lucide-react";

import { PageIntro, Panel, Section } from "../_components/showcase";

export default function FeedbackPage() {
  return (
    <main>
      <Toast />
      <PageIntro eyebrow="Components / 03" title="Feedback" count="6 families" description="Alerts, progress indicators, loading skeletons, empty states, spinners, and toast notifications." />
      <div className="px-4 md:px-12 py-6 pb-20">
        <Section index="03.1" title="Alert" description="Informational and destructive message banners with title and description slots.">
          <div className="grid grid-cols-1 gap-6">
            <Panel name="Alert / message banners">
              <div className="space-y-4">
                <h3 className="sr-only">Alert banners</h3>
                <h4 className="sr-only">System notifications</h4>
                <Alert className="p-4">
                  <Info className="size-4" />
                  <AlertTitle>Information</AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground mt-1">
                    A neutral message with additional context and helpful tips for collaborators.
                  </AlertDescription>
                </Alert>
                <Alert variant="destructive" className="p-4">
                  <CircleAlert className="size-4" />
                  <AlertTitle>Sync failed</AlertTitle>
                  <AlertDescription className="text-xs text-destructive/90 mt-1">
                    Reconnect the integration and retry the sync action to resolve repository conflicts.
                  </AlertDescription>
                </Alert>
                <Alert className="p-4">
                  <AlertTitle>Note without icon</AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground mt-1">
                    Alerts can also be structured as lightweight text-only message headings and copy.
                  </AlertDescription>
                </Alert>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="03.2" title="Progress & Spinners" description="Deterministic progress values showing operation completion percentages and inline activity spinners.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Progress / deterministic values">
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-muted-foreground font-medium">
                    <span>Initial queue</span>
                    <span>0%</span>
                  </div>
                  <Progress value={0} aria-label="Zero progress" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-muted-foreground font-medium">
                    <span>Uploading package assets</span>
                    <span className="text-foreground font-semibold">37%</span>
                  </div>
                  <Progress value={37} aria-label="Upload progress" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-muted-foreground font-medium">
                    <span>Verification complete</span>
                    <span className="text-foreground font-semibold">100%</span>
                  </div>
                  <Progress value={100} aria-label="Complete progress" />
                </div>
              </div>
            </Panel>
            <Panel name="Spinner / inline loading">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-foreground block">Inline indicators</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <Spinner />
                      <span>Loading workspace...</span>
                    </div>
                    <Button disabled size="sm">
                      <Spinner className="mr-2 size-3.5" />
                      Saving
                    </Button>
                  </div>
                </div>
                <Separator />
                <p className="text-xs text-muted-foreground m-0">
                  Spinners adapt to the current font size and text tone, preserving interaction dimensions during pending asynchronous actions.
                </p>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="03.3" title="Skeleton" description="Shape-driven loading placeholders matching surface dimensions.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Skeleton / profile card">
              <div className="flex items-center gap-3.5 p-2">
                <Skeleton className="size-12 rounded-full shrink-0" />
                <div className="flex flex-col flex-1 gap-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-4/5" />
                </div>
              </div>
            </Panel>
            <Panel name="Skeleton / document preview">
              <div className="space-y-3 p-2">
                <Skeleton className="h-24 w-full rounded-lg" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-full" />
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="03.4" title="Empty" description="Zero-data states with icons, titles, copy, and action buttons.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Empty / queue" surface="transparent">
              <Empty className="rounded-xl border bg-card p-8 md:p-10 shadow-xs">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Inbox className="size-6 text-muted-foreground" />
                  </EmptyMedia>
                  <EmptyTitle className="text-base font-semibold">Nothing waiting</EmptyTitle>
                  <EmptyDescription className="text-xs text-muted-foreground">
                    New requests and pull requests will appear in this review queue.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent className="mt-4">
                  <Button size="sm">Create request</Button>
                </EmptyContent>
              </Empty>
            </Panel>
            <Panel name="Empty / search results" surface="transparent">
              <Empty className="rounded-xl border bg-card p-8 md:p-10 shadow-xs">
                <EmptyHeader>
                  <EmptyMedia>
                    <div className="grid place-items-center w-20 h-16 border border-dashed border-border text-muted-foreground text-xl rounded-lg font-mono bg-muted/40">
                      00
                    </div>
                  </EmptyMedia>
                  <EmptyTitle className="text-base font-semibold">No results found</EmptyTitle>
                  <EmptyDescription className="text-xs text-muted-foreground">
                    Adjust the filters or search query to find relevant components.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent className="mt-4">
                  <Button size="sm" variant="outline">Reset search</Button>
                </EmptyContent>
              </Empty>
            </Panel>
          </div>
        </Section>

        <Section index="03.5" title="Toast" description="Floating notifications powered by Sonner with custom actions and messages.">
          <div className="grid grid-cols-1 gap-6">
            <Panel name="Toast / notification triggers">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm" onClick={() => toast("Deployment completed successfully.")}>
                    Trigger toast
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => toast.success("Changes saved to cloud.")}>
                    Success toast
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => toast.error("Unable to connect to server.")}>
                    Error toast
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground m-0 leading-normal">
                  Sonner notifications render through a portalled overlay, maintaining full keyboard accessibility and theme awareness.
                </p>
              </div>
            </Panel>
          </div>
        </Section>
      </div>
    </main>
  );
}
