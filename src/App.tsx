import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  Sparkles,
  X,
  User,
  Mail,
  Moon,
  Sun,
  ArrowRight,
  MessageSquareCode,
} from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Field,
  FieldLabel,
  FieldGroup,
} from "@/components/ui/field"

export function App() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background p-6 font-sans antialiased transition-colors duration-300">
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/20" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

      {/* Floating Theme Toggle */}
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="absolute top-6 right-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border/40 bg-card/40 text-foreground shadow-xs backdrop-blur-md transition-colors hover:bg-accent duration-200"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      {/* Main Container Card */}
      <Drawer>
        <div className="relative z-10 flex flex-col items-center justify-center rounded-3xl border border-border/40 bg-card/40 p-10 text-center shadow-2xl backdrop-blur-md max-w-md w-full transition-transform hover:scale-[1.01] duration-300">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30">
            <Sparkles className="h-7 w-7 animate-pulse" />
          </div>

          <h1 className="mb-2 text-2xl font-bold tracking-tight text-foreground">Drawer Playground</h1>
          <p className="mb-8 text-sm text-muted-foreground leading-relaxed">
            Click the button below to toggle a fluid base-ui powered sliding drawer with custom popovers and rich typography.
          </p>

          <DrawerTrigger asChild>
            <Button className="group gap-2 rounded-full px-6 py-5 text-sm font-medium shadow-lg hover:shadow-indigo-500/20 transition-all duration-300">
              Open Drawer
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 duration-200" />
            </Button>
          </DrawerTrigger>
        </div>

        {/* Drawer Component */}
        <DrawerContent className="max-w-none w-full inset-x-0 bottom-0 p-6 before:inset-x-0 before:bottom-0 before:rounded-t-3xl before:rounded-b-none">
          <div className="max-w-3xl mx-auto w-full">
            {/* Header */}
            <DrawerHeader className="!text-left px-0">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                  <MessageSquareCode className="h-4 w-4" />
                </div>
                <DrawerTitle className="text-lg font-semibold leading-none">Interactive Playground</DrawerTitle>
              </div>
              <DrawerDescription className="text-xs text-muted-foreground mt-1.5">
                Configure your profile details and write a personalized message within this context.
              </DrawerDescription>
            </DrawerHeader>

            {/* Content Area */}
            <div className="py-4 px-0 flex flex-col gap-4">
              {/* Item 1: Outline button to open a popover that has two input groups */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Quick Actions
                </label>
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        variant="outline"
                        className="w-[120px]"
                      >
                        Open Popover
                      </Button>
                    }
                  />
                  <PopoverContent className="w-80 p-4 shadow-xl border border-border/50 bg-popover/90 backdrop-blur-md rounded-2xl flex flex-col gap-4">
                    <PopoverHeader className="p-0 flex flex-col gap-1">
                      <PopoverTitle className="text-sm font-semibold">Recipient Info</PopoverTitle>
                      <PopoverDescription className="text-xs text-muted-foreground">
                        Provide contact credentials below to personalize delivery.
                      </PopoverDescription>
                    </PopoverHeader>

                    <FieldGroup>
                      <Field>
                        <FieldLabel htmlFor="fullname-input">Full Name</FieldLabel>
                        <InputGroup className="h-auto">
                          <InputGroupInput id="fullname-input" placeholder="e.g. Sarah Connor" />
                          <InputGroupAddon align="block-start">
                            <InputGroupText>
                              <User className="h-3.5 w-3.5 text-indigo-500" />
                            </InputGroupText>
                          </InputGroupAddon>
                        </InputGroup>
                      </Field>

                      <Field>
                        <FieldLabel htmlFor="email-input">Email Address</FieldLabel>
                        <InputGroup className="h-auto">
                          <InputGroupInput id="email-input" type="email" placeholder="e.g. sarah@skynet.com" />
                          <InputGroupAddon align="block-start">
                            <InputGroupText>
                              <Mail className="h-3.5 w-3.5 text-indigo-500" />
                            </InputGroupText>
                          </InputGroupAddon>
                        </InputGroup>
                      </Field>
                    </FieldGroup>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Item 2: Input group with select component */}
              <Field>
                <FieldLabel htmlFor="visibility-select">Visibility Status</FieldLabel>
                <InputGroup className="h-auto">
                  <Select defaultValue="public">
                    <SelectTrigger id="visibility-select" className="w-full flex-1 border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 focus-visible:border-transparent cursor-pointer pl-3 pr-8">
                      <SelectValue placeholder="Select visibility..." />
                    </SelectTrigger>
                    <SelectContent className="z-[110]">
                      <SelectItem value="public">Public note</SelectItem>
                      <SelectItem value="private">Private note</SelectItem>
                    </SelectContent>
                  </Select>
                  <InputGroupAddon align="block-start">
                    <InputGroupText>
                      Status
                    </InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
              </Field>
            </div>

            {/* Footer with Close Button */}
            <DrawerFooter className="px-0 py-4 pt-2">
              <DrawerClose asChild>
                <Button variant="secondary" className="w-full rounded-xl py-5 hover:bg-muted font-medium transition-colors gap-2 flex items-center justify-center cursor-pointer">
                  <X className="h-4 w-4 text-muted-foreground" />
                  Close Panel
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

export default App

