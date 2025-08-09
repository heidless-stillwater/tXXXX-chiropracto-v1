"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Palette, Sun, Moon, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const PRIMARY_COLORS = ["red", "orange", "amber", "yellow", "lime", "green", "emerald", "teal", "cyan", "sky", "blue", "indigo", "violet", "purple", "fuchsia", "pink", "rose"];
const colorClasses: Record<string, string> = {
  red: 'text-red-500',
  orange: 'text-orange-500',
  amber: 'text-amber-500',
  yellow: 'text-yellow-500',
  lime: 'text-lime-500',
  green: 'text-green-500',
  emerald: 'text-emerald-500',
  teal: 'text-teal-500',
  cyan: 'text-cyan-500',
  sky: 'text-sky-500',
  blue: 'text-blue-500',
  indigo: 'text-indigo-500',
  violet: 'text-violet-500',
  purple: 'text-purple-500',
  fuchsia: 'text-fuchsia-500',
  pink: 'text-pink-500',
  rose: 'text-rose-500',
}

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [activeTheme, setActiveTheme] = React.useState(theme);
  const [isMounted, setIsMounted] = React.useState(false);
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
    // Initial check for dark mode
    if (typeof window !== 'undefined') {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    }
  }, []);

  const handleColorChange = (color: string) => {
    const mode = isDarkMode ? 'dark' : 'light';
    const finalTheme = `${color}-${mode}`;
    setTheme(finalTheme);
  };

  const handleModeToggle = (checked: boolean) => {
    const currentTheme = theme || 'blue-light';
    const color = currentTheme.split('-')[0];
    const newMode = checked ? 'dark' : 'light';
    const finalTheme = `${color}-${newMode}`;
    setTheme(finalTheme);
    setIsDarkMode(checked);
  }

  React.useEffect(() => {
    if (!isMounted) return;
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          const newTheme = document.documentElement.className;
          const newIsDarkMode = newTheme.includes('dark');
          setActiveTheme(newTheme);
          setIsDarkMode(newIsDarkMode);
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, [isMounted]);

  if (!isMounted) {
    return (
        <Button variant="ghost" size="icon">
          <Palette className="h-[1.2rem] w-[1.2rem] transition-all" />
          <span className="sr-only">Toggle theme</span>
        </Button>
    );
  }
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Palette className="h-[1.2rem] w-[1.2rem] transition-all" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <div className="flex items-center p-2">
            <Label htmlFor="dark-mode-switch" className="flex items-center gap-2">
                {isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Label>
            <Switch
                id="dark-mode-switch"
                checked={isDarkMode}
                onCheckedChange={handleModeToggle}
                className="ml-auto"
            />
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            Primary Colors
          </DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>
              {PRIMARY_COLORS.map(color => (
                <DropdownMenuItem key={color} onClick={() => handleColorChange(color)}>
                  <Zap className={cn("mr-2 h-4 w-4", colorClasses[color])} />
                  <span>{color.charAt(0).toUpperCase() + color.slice(1)}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
        <DropdownMenuItem onClick={() => setTheme(isDarkMode ? "dark" : "light")}>
          Default Theme
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
