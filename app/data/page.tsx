"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Badge,
  Button,
  Calendar,
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  DataTable,
  type DataTableColumn,
  DatePicker,
  Input,
  Label,
  Questionnaire,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@mivabyte/ui";
import {
  Calculator,
  Calendar as CalendarIcon,
  CreditCard,
  Send,
  Settings,
  Smile,
  User,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import { PageIntro, Panel, Section } from "../_components/showcase";

interface Payment {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
}

const paymentsData: Payment[] = [
  { id: "p1", amount: 316.0, status: "success", email: "ken99@yahoo.com" },
  { id: "p2", amount: 242.0, status: "processing", email: "abe45@gmail.com" },
  { id: "p3", amount: 837.5, status: "pending", email: "monserrat44@gmail.com" },
  { id: "p4", amount: 874.0, status: "success", email: "silas22@gmail.com" },
];

const paymentColumns: DataTableColumn<Payment>[] = [
  {
    id: "status",
    header: "Status",
    cell: (row) => {
      const variant =
        row.status === "success"
          ? "default"
          : row.status === "processing"
          ? "secondary"
          : row.status === "failed"
          ? "destructive"
          : "outline";
      return (
        <Badge variant={variant} className="capitalize text-[11px] h-5 px-2">
          {row.status}
        </Badge>
      );
    },
  },
  {
    id: "email",
    header: "Customer",
    cell: (row) => (
      <span className="lowercase font-mono text-xs text-muted-foreground">{row.email}</span>
    ),
  },
  {
    id: "amount",
    header: "Amount",
    cell: (row) => (
      <span className="font-semibold font-mono text-xs">${row.amount.toFixed(2)}</span>
    ),
  },
];

const invoices = [
  { invoice: "INV-001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
  { invoice: "INV-002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
  { invoice: "INV-003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
];

const chartData = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const emptySubscribe = () => () => {};

export default function DataPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  return (
    <main>
      <PageIntro
        eyebrow="Components / 10"
        title="Data"
        count="8 families"
        description="Data tables, standard tabular layouts, calendars, date pickers, metrics charts, carousels, command menus, and questionnaire forms."
      />

      <div className="px-4 md:px-12 py-4 pb-16">
        <Section
          index="10.1"
          title="DataTable"
          description="Generic typed data table rendering columnar datasets with custom cell renderers."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="DataTable / payments" wide surface="canvas">
              <div className="rounded-xl border border-border bg-background overflow-hidden shadow-xs">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-foreground">Recent Transactions</div>
                    <p className="text-xs text-muted-foreground">Direct payments across workspaces</p>
                  </div>
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    4 total
                  </Badge>
                </div>
                <div className="p-2">
                  <DataTable columns={paymentColumns} data={paymentsData} getRowId={(row) => row.id} />
                </div>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="10.2"
          title="Table"
          description="HTML-semantic table primitives with header, body, row, cell, footer, and caption components."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="Table / invoices" wide surface="canvas">
              <div className="rounded-xl border border-border bg-background overflow-hidden shadow-xs">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-foreground">Billing Statement</div>
                    <p className="text-xs text-muted-foreground">Workspace invoice ledger</p>
                  </div>
                  <Badge variant="outline" className="text-emerald-600 border-emerald-500/30 text-[10px]">
                    Active Account
                  </Badge>
                </div>
                <div className="p-2">
                  <Table>
                    <TableCaption className="text-xs mb-2">A list of recent workspace invoices.</TableCaption>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[120px] text-xs font-semibold">Invoice</TableHead>
                        <TableHead className="text-xs font-semibold">Status</TableHead>
                        <TableHead className="text-xs font-semibold">Method</TableHead>
                        <TableHead className="text-right text-xs font-semibold">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {invoices.map((inv) => (
                        <TableRow key={inv.invoice}>
                          <TableCell className="font-mono text-xs font-semibold">{inv.invoice}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                inv.paymentStatus === "Paid"
                                  ? "default"
                                  : inv.paymentStatus === "Pending"
                                  ? "secondary"
                                  : "destructive"
                              }
                              className="text-[10px] h-5"
                            >
                              {inv.paymentStatus}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">{inv.paymentMethod}</TableCell>
                          <TableCell className="text-right font-mono text-xs font-semibold">
                            {inv.totalAmount}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    <TableFooter>
                      <TableRow className="bg-muted/40 font-semibold text-xs">
                        <TableCell colSpan={3}>Total Billed</TableCell>
                        <TableCell className="text-right font-mono">$750.00</TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </div>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="10.3"
          title="Calendar & DatePicker"
          description="Interactive date selection primitives built on react-day-picker."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="Calendar / interactive" surface="canvas">
              <div className="flex flex-col items-center justify-center p-6 text-center">
                <span className="text-xs font-semibold text-foreground mb-1 block">Full Month Calendar</span>
                <p className="text-xs text-muted-foreground max-w-xs mb-4">
                  Accessible keyboard navigation with month, year, and day selection.
                </p>
                {mounted ? (
                  <div className="p-3 bg-background rounded-xl border border-border shadow-xs">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md"
                      labels={{ labelNav: () => "Calendar navigation" }}
                    />
                  </div>
                ) : (
                  <div className="h-[300px] w-full max-w-[280px] rounded-xl border bg-muted/20" />
                )}
              </div>
            </Panel>

            <Panel name="DatePicker / component" surface="canvas">
              <div className="flex flex-col items-center justify-center p-6 text-center">
                <span className="text-xs font-semibold text-foreground mb-1 block">DatePicker Primitive</span>
                <p className="text-xs text-muted-foreground max-w-xs mb-4">
                  Shared day-picker implementation with unified date selection bindings.
                </p>
                {mounted ? (
                  <div className="p-3 bg-background rounded-xl border border-border shadow-xs">
                    <DatePicker
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md"
                    />
                  </div>
                ) : (
                  <div className="h-10 w-full max-w-[280px] rounded-lg border bg-muted/20" />
                )}
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="10.4"
          title="Chart"
          description="Themeable, accessible chart primitive wrapper built with Recharts."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="Chart / bar metric" wide surface="canvas">
              <div className="p-6 bg-background rounded-xl border border-border shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border mb-4">
                  <div>
                    <div className="text-sm font-semibold text-foreground">Traffic Analysis</div>
                    <p className="text-xs text-muted-foreground">Monthly desktop vs. mobile device impressions</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] font-mono">Q1–Q2 2026</Badge>
                  </div>
                </div>
                <ChartContainer config={chartConfig} className="h-[280px] w-full">
                  <BarChart accessibilityLayer data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      tickMargin={10}
                      axisLine={false}
                      tick={{ fontSize: 12 }}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="desktop" fill="var(--color-desktop)" radius={[4, 4, 0, 0]} isAnimationActive={false} />
                    <Bar dataKey="mobile" fill="var(--color-mobile)" radius={[4, 4, 0, 0]} isAnimationActive={false} />
                  </BarChart>
                </ChartContainer>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="10.5"
          title="Carousel"
          description="Motion slide and swipe component built with Embla Carousel."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="Carousel / slides" wide surface="canvas">
              <div className="w-full max-w-lg mx-auto px-12 py-6">
                <Carousel>
                  <CarouselContent>
                    {[
                      { step: "01", title: "Sprint Planning", desc: "Define engineering deliverables and map milestones." },
                      { step: "02", title: "Backlog Refinement", desc: "Prioritize user tickets and establish team scope." },
                      { step: "03", title: "Design Review", desc: "Audit Figma token parity and layout accessibility." },
                      { step: "04", title: "Release Verification", desc: "Automate E2E testing and deploy tagged binaries." },
                    ].map((item) => (
                      <CarouselItem key={item.title}>
                        <div className="p-1">
                          <Card className="border border-border shadow-xs bg-background">
                            <CardContent className="flex flex-col aspect-video items-center justify-center p-6 text-center">
                              <Badge variant="secondary" className="font-mono text-[10px] mb-2">
                                Stage {item.step}
                              </Badge>
                              <div className="text-base font-semibold text-foreground">{item.title}</div>
                              <p className="text-xs text-muted-foreground mt-1 max-w-xs leading-relaxed">
                                {item.desc}
                              </p>
                            </CardContent>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="10.6"
          title="Command"
          description="Fast, composable, unstyled command menu palette built on cmdk."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="Command / palette" wide surface="canvas">
              <div className="flex justify-center p-4">
                <Command className="rounded-xl border border-border shadow-md max-w-lg bg-background">
                  <CommandInput placeholder="Type a command or search..." />
                  <CommandSeparator />
                  <CommandList className="p-1">
                    <CommandEmpty>No results found.</CommandEmpty>
                    <CommandGroup heading="Suggestions">
                      <CommandItem className="rounded-md">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        <span>Calendar</span>
                      </CommandItem>
                      <CommandItem className="rounded-md">
                        <Smile className="mr-2 h-4 w-4" />
                        <span>Search Emoji</span>
                      </CommandItem>
                      <CommandItem disabled className="rounded-md">
                        <Calculator className="mr-2 h-4 w-4" />
                        <span>Calculator (Offline)</span>
                      </CommandItem>
                    </CommandGroup>
                    <CommandGroup heading="Settings">
                      <CommandItem className="rounded-md">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                        <CommandShortcut>⌘P</CommandShortcut>
                      </CommandItem>
                      <CommandItem className="rounded-md">
                        <CreditCard className="mr-2 h-4 w-4" />
                        <span>Billing</span>
                        <CommandShortcut>⌘B</CommandShortcut>
                      </CommandItem>
                      <CommandItem className="rounded-md">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                        <CommandShortcut>⌘S</CommandShortcut>
                      </CommandItem>
                    </CommandGroup>
                  </CommandList>
                </Command>
              </div>
            </Panel>
          </div>
        </Section>

        <Section
          index="10.7"
          title="Questionnaire"
          description="Survey and multi-step inquiry form wrapper."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Panel name="Questionnaire / survey" surface="canvas">
              <div className="p-6 bg-background rounded-xl border border-border shadow-xs max-w-md mx-auto">
                <Questionnaire
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                  className="gap-5"
                >
                  <div className="space-y-1 pb-3 border-b border-border">
                    <h3 className="text-sm font-semibold text-foreground">User Experience Survey</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Provide feedback on design token consistency and component ergonomics.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="q-experience" className="text-xs font-semibold">Primary role</Label>
                    <Input id="q-experience" placeholder="e.g. Design Engineer, Product Lead" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="q-comments" className="text-xs font-semibold">Comments & Suggestions</Label>
                    <Input id="q-comments" placeholder="What improvements would you like to see?" />
                  </div>
                  <Button type="submit" className="w-full mt-2">
                    <Send className="size-4 mr-2" />
                    Submit response
                  </Button>
                </Questionnaire>
              </div>
            </Panel>
          </div>
        </Section>
      </div>
    </main>
  );
}

