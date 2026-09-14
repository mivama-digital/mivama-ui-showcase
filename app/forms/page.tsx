"use client";

import {
  Checkbox,
  Combobox,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
  InputGroup,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Label,
  NativeSelect,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Separator,
  Slider,
  Switch,
  Textarea,
  Button,
} from "@mivabyte/ui";
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Fixture, PageIntro, Panel, Section } from "../_components/showcase";

const comboboxOptions = [
  { value: "nextjs", label: "Next.js" },
  { value: "react", label: "React 19" },
  { value: "tailwind", label: "Tailwind CSS v4" },
  { value: "shadcn", label: "shadcn/ui" },
];

export default function FormsPage() {
  const [selectedCombobox, setSelectedCombobox] = useState("nextjs");
  const [sliderValue, setSliderValue] = useState([50]);
  const [otp, setOtp] = useState("123456");
  const sliderRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const thumb = sliderRef.current?.querySelector('[role="slider"]');
    if (thumb) {
      thumb.setAttribute("aria-label", "Volume level");
    }
  }, []);

  return (
    <main>
      <PageIntro eyebrow="Components / 04" title="Forms" count="13 families" description="Native and composed form controls: inputs, OTP, textarea, switch, checkbox, radio, selects, combobox, and sliders." />
      <div className="px-4 md:px-12 py-6 pb-20">
        <Section index="04.1" title="Input" description="Native input states including search, placeholder, required, read-only, disabled, and invalid.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Input / text states">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Fixture label="Default"><Input defaultValue="Mivabyte Portal" /></Fixture>
                <Fixture label="Placeholder"><Input placeholder="Search projects..." type="search" /></Fixture>
                <Fixture label="Required"><Input required placeholder="Required value" /></Fixture>
                <Fixture label="Read only"><Input readOnly value="Locked value" /></Fixture>
                <Fixture label="Disabled"><Input disabled value="Unavailable" /></Fixture>
                <Fixture label="Invalid" error="Enter a valid project name."><Input aria-invalid defaultValue="Wrong value" /></Fixture>
              </div>
            </Panel>
            <Panel name="Input / native types">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Fixture label="Email"><Input type="email" placeholder="name@company.com" /></Fixture>
                <Fixture label="Password"><Input type="password" defaultValue="password" /></Fixture>
                <Fixture label="Number"><Input type="number" min={0} max={10} step={1} defaultValue={4} /></Fixture>
                <Fixture label="Date"><Input type="date" /></Fixture>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="04.2" title="Input Group & Input OTP" description="Combined input containers and accessible one-time password pin code fields.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="InputGroup / combined actions">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Search with action</Label>
                  <InputGroup className="p-1 items-center gap-1.5">
                    <Search className="size-4 text-muted-foreground ml-2.5 shrink-0" />
                    <Input placeholder="Search components or tokens..." className="border-0 shadow-none focus-visible:ring-0 h-9" />
                    <Button size="sm" className="h-8">Search</Button>
                  </InputGroup>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Coupon discount</Label>
                  <InputGroup className="p-1 items-center gap-1.5">
                    <Input placeholder="Enter discount code..." className="border-0 shadow-none focus-visible:ring-0 h-9 font-mono text-xs" />
                    <Button size="sm" variant="secondary" className="h-8">Apply</Button>
                  </InputGroup>
                </div>
              </div>
            </Panel>
            <Panel name="InputOTP / verification code">
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label>Verification PIN</Label>
                  <span className="text-xs text-muted-foreground block">
                    Enter the 6-digit one-time passcode sent to your device.
                  </span>
                </div>
                <div className="py-2">
                  <InputOTP maxLength={6} value={otp} onChange={setOtp} aria-label="Verification PIN">
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="04.3" title="Textarea" description="Multiline text inputs supporting placeholder, disabled, and invalid error states.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Textarea / content">
              <div className="space-y-4">
                <Fixture label="Project summary" hint="Brief overview of current deliverables.">
                  <Textarea placeholder="Add context for your team..." rows={3} />
                </Fixture>
                <Fixture label="Changelog notes">
                  <Textarea defaultValue={"First line\nSecond line\nThird line"} rows={3} />
                </Fixture>
              </div>
            </Panel>
            <Panel name="Textarea / states">
              <div className="space-y-4">
                <Fixture label="Invalid feedback" error="Add more context before continuing.">
                  <Textarea aria-invalid defaultValue="Needs correction" rows={3} />
                </Fixture>
                <Fixture label="Archived description">
                  <Textarea disabled value="Unavailable content" rows={3} />
                </Fixture>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="04.4" title="Switch" description="Accessible toggle switches supporting checked, unchecked, and disabled states.">
          <div className="grid grid-cols-1 gap-6">
            <Panel name="Switch / preference settings">
              <div className="divide-y divide-border/60">
                <div className="flex items-center justify-between py-3.5 gap-4">
                  <div className="space-y-0.5">
                    <label htmlFor="sw-email" className="text-sm font-medium text-foreground cursor-pointer">
                      Unchecked
                    </label>
                    <p className="text-xs text-muted-foreground m-0">Receive email digests and weekly summaries.</p>
                  </div>
                  <Switch id="sw-email" aria-label="Unchecked" />
                </div>
                <div className="flex items-center justify-between py-3.5 gap-4">
                  <div className="space-y-0.5">
                    <label htmlFor="sw-push" className="text-sm font-medium text-foreground cursor-pointer">
                      Checked
                    </label>
                    <p className="text-xs text-muted-foreground m-0">Immediate push notifications for priority mentions.</p>
                  </div>
                  <Switch id="sw-push" aria-label="Checked" defaultChecked />
                </div>
                <div className="flex items-center justify-between py-3.5 gap-4 opacity-60">
                  <div className="space-y-0.5">
                    <span className="text-sm font-medium text-foreground">Disabled unchecked</span>
                    <p className="text-xs text-muted-foreground m-0">Feature restricted by workspace organization policy.</p>
                  </div>
                  <Switch aria-label="Disabled unchecked" disabled />
                </div>
                <div className="flex items-center justify-between py-3.5 gap-4 opacity-60">
                  <div className="space-y-0.5">
                    <span className="text-sm font-medium text-foreground">Disabled checked</span>
                    <p className="text-xs text-muted-foreground m-0">Mandatory audit logging enabled for security compliance.</p>
                  </div>
                  <Switch aria-label="Disabled checked" disabled defaultChecked />
                </div>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="04.5" title="Checkbox & Radio Group" description="Standard selection controls for multiple and single choice options.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Checkbox / selection controls">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox id="terms" defaultChecked className="mt-0.5" />
                  <div className="grid gap-1 leading-none">
                    <Label htmlFor="terms" className="text-sm font-medium leading-none cursor-pointer">
                      Accept terms and conditions
                    </Label>
                    <p className="text-xs text-muted-foreground">Required to deploy applications to production.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Checkbox id="newsletter" className="mt-0.5" />
                  <div className="grid gap-1 leading-none">
                    <Label htmlFor="newsletter" className="text-sm font-medium leading-none cursor-pointer">
                      Subscribe to release updates
                    </Label>
                    <p className="text-xs text-muted-foreground">Get notified when new UI components are published.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 opacity-60">
                  <Checkbox id="disabled-cb" disabled className="mt-0.5" />
                  <div className="grid gap-1 leading-none">
                    <Label htmlFor="disabled-cb" className="text-sm font-medium leading-none text-muted-foreground">
                      Disabled option
                    </Label>
                    <p className="text-xs text-muted-foreground">Requires administrator privileges.</p>
                  </div>
                </div>
              </div>
            </Panel>
            <Panel name="RadioGroup / density preferences">
              <RadioGroup defaultValue="comfortable" className="space-y-3">
                <div className="flex items-start space-x-3 p-2.5 rounded-lg border border-border/50 hover:bg-muted/40 transition-colors">
                  <RadioGroupItem value="comfortable" id="r-comfortable" className="mt-0.5" />
                  <div className="grid gap-1 leading-none">
                    <Label htmlFor="r-comfortable" className="text-sm font-medium cursor-pointer">
                      Comfortable density
                    </Label>
                    <span className="text-xs text-muted-foreground">Standard spacing tuned for content discovery.</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-2.5 rounded-lg border border-border/50 hover:bg-muted/40 transition-colors">
                  <RadioGroupItem value="compact" id="r-compact" className="mt-0.5" />
                  <div className="grid gap-1 leading-none">
                    <Label htmlFor="r-compact" className="text-sm font-medium cursor-pointer">
                      Compact density
                    </Label>
                    <span className="text-xs text-muted-foreground">Higher data density for analytical views.</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-2.5 rounded-lg border border-border/30 opacity-60">
                  <RadioGroupItem value="disabled" id="r-disabled" disabled className="mt-0.5" />
                  <div className="grid gap-1 leading-none">
                    <Label htmlFor="r-disabled" className="text-sm font-medium text-muted-foreground">
                      Disabled option
                    </Label>
                    <span className="text-xs text-muted-foreground">Custom enterprise density profiles.</span>
                  </div>
                </div>
              </RadioGroup>
            </Panel>
          </div>
        </Section>

        <Section index="04.6" title="Field & Native Select" description="Structured form fields with labels, descriptions, and error states.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Field / semantic composition">
              <div className="space-y-5">
                <Field className="space-y-1.5">
                  <FieldLabel htmlFor="workspace-name">Workspace name</FieldLabel>
                  <Input id="workspace-name" defaultValue="Mivabyte Design" />
                  <FieldDescription>Visible to everyone in your organization.</FieldDescription>
                </Field>
                <Separator />
                <Field className="space-y-1.5">
                  <FieldLabel htmlFor="workspace-slug">Workspace slug</FieldLabel>
                  <Input id="workspace-slug" aria-invalid defaultValue="mivabyte design" />
                  <FieldError>Use letters, numbers, and hyphens only.</FieldError>
                </Field>
              </div>
            </Panel>
            <Panel name="NativeSelect + FieldSet">
              <FieldSet className="space-y-4">
                <FieldLegend className="text-sm font-semibold text-foreground">
                  Environment configuration
                </FieldLegend>
                <Field className="space-y-1.5">
                  <FieldLabel htmlFor="native-env">Deployment target</FieldLabel>
                  <NativeSelect id="native-env" defaultValue="staging">
                    <option value="development">Development</option>
                    <option value="staging">Staging</option>
                    <option value="production">Production</option>
                  </NativeSelect>
                  <FieldDescription>Native browser select element styled with theme tokens.</FieldDescription>
                </Field>
              </FieldSet>
            </Panel>
          </div>
        </Section>

        <Section index="04.7" title="Select & Combobox" description="Rich dropdown selection and searchable autocompletion.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Panel name="Select / popover dropdown">
              <div className="space-y-2">
                <Label>Framework</Label>
                <Select defaultValue="next">
                  <SelectTrigger aria-label="Framework">
                    <SelectValue placeholder="Select framework" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>React Ecosystem</SelectLabel>
                      <SelectItem value="next">Next.js</SelectItem>
                      <SelectItem value="remix">Remix</SelectItem>
                      <SelectItem value="astro">Astro</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <span className="text-xs text-muted-foreground block">
                  Accessible select popover with keyboard navigation and focus management.
                </span>
              </div>
            </Panel>
            <Panel name="Combobox / searchable select">
              <div className="space-y-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium leading-none">Technology stack</span>
                  <Combobox
                    options={comboboxOptions}
                    value={selectedCombobox}
                    onValueChange={setSelectedCombobox}
                    placeholder="Select technology..."
                  />
                </label>
                <span className="text-xs text-muted-foreground block">
                  Filtered autocompletion list powered by command palette semantics.
                </span>
              </div>
            </Panel>
          </div>
        </Section>

        <Section index="04.8" title="Slider" description="Range selection input for continuous numeric values.">
          <div className="grid grid-cols-1 gap-6">
            <Panel name="Slider / value range">
              <div className="flex flex-col max-w-md space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <Label>Volume level</Label>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-muted text-foreground font-semibold">
                    {sliderValue[0]}%
                  </span>
                </div>
                <Slider
                  ref={sliderRef}
                  value={sliderValue}
                  onValueChange={setSliderValue}
                  max={100}
                  step={1}
                />
                <div className="flex justify-between text-[11px] text-muted-foreground">
                  <span>Mute (0%)</span>
                  <span>Max (100%)</span>
                </div>
              </div>
            </Panel>
          </div>
        </Section>
      </div>
    </main>
  );
}
