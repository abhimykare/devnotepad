"use client"

import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"

const DropdownMenu = DropdownMenuPrimitive.Root
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger
const DropdownMenuGroup = DropdownMenuPrimitive.Group
const DropdownMenuPortal = DropdownMenuPrimitive.Portal
const DropdownMenuSub = DropdownMenuPrimitive.Sub
const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup

const DropdownMenuSubTrigger = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger>
>(({ children, ...props }, ref) => (
    <DropdownMenuPrimitive.SubTrigger
        ref={ref}
        style={{
            display: 'flex',
            cursor: 'pointer',
            alignItems: 'center',
            borderRadius: '4px',
            padding: '6px 8px',
            fontSize: '0.875rem',
            outline: 'none',
            transition: 'background 0.2s',
        }}
        {...props}
    >
        {children}
    </DropdownMenuPrimitive.SubTrigger>
))
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName

const DropdownMenuSubContent = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ ...props }, ref) => (
    <DropdownMenuPrimitive.SubContent
        ref={ref}
        style={{
            zIndex: 50,
            minWidth: '128px',
            overflow: 'hidden',
            borderRadius: '6px',
            border: '1px solid var(--border)',
            background: 'var(--card)',
            padding: '4px',
            color: 'var(--text-primary)',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        }}
        {...props}
    />
))
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName

const DropdownMenuContent = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.Content>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ sideOffset = 4, ...props }, ref) => (
    <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
            ref={ref}
            sideOffset={sideOffset}
            style={{
                zIndex: 50,
                minWidth: '128px',
                overflow: 'hidden',
                borderRadius: '6px',
                border: '1px solid var(--border)',
                background: 'var(--card)',
                padding: '4px',
                color: 'var(--text-primary)',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            }}
            {...props}
        />
    </DropdownMenuPrimitive.Portal>
))
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName

const DropdownMenuItem = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.Item>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item>
>(({ ...props }, ref) => (
    <DropdownMenuPrimitive.Item
        ref={ref}
        style={{
            position: 'relative',
            display: 'flex',
            cursor: 'pointer',
            alignItems: 'center',
            borderRadius: '4px',
            padding: '6px 8px',
            fontSize: '0.875rem',
            outline: 'none',
            transition: 'background 0.2s',
        }}
        {...props}
    />
))
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName

const DropdownMenuSeparator = React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ ...props }, ref) => (
    <DropdownMenuPrimitive.Separator
        ref={ref}
        style={{
            margin: '4px 0',
            height: '1px',
            background: 'var(--border)',
        }}
        {...props}
    />
))
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName

export {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuGroup,
    DropdownMenuPortal,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuRadioGroup,
}
