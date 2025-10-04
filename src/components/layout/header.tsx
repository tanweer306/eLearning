"use client";

import * as React from "react";
import Link from "next/link";
import {
  Bell,
  Search,
  Menu,
  User,
  LogOut,
  Settings,
  HelpCircle } from
"lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onMenuClick?: () => void;
  className?: string;
}

export function Header({ onMenuClick, className }: HeaderProps) {
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 h-16 border-b border-neutral-200 bg-white z-40",
        className
      )}
      data-oid="f05lam9">

      <div
        className="flex h-full items-center justify-between px-4 md:px-6"
        data-oid="87zv2t4">

        {/* Left section */}
        <div className="flex items-center gap-4" data-oid="4.l:meo">
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 hover:bg-neutral-100 rounded-lg"
            data-oid=":4pezn.">

            <Menu className="h-5 w-5" data-oid="-wvf:1." />
          </button>

          <Link href="/" className="flex items-center gap-2" data-oid="ugik:gl">
            <div
              className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center"
              data-oid="h981bcr">

              <span className="text-white font-bold text-lg" data-oid="egq:b8l">
                E
              </span>
            </div>
            <span
              className="hidden md:block font-display font-bold text-xl bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent"
              data-oid="7261zk.">

              EduAI
            </span>
          </Link>
        </div>

        {/* Center - Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-8" data-oid="..wc:wu">
          <div className="relative w-full" data-oid="_o2wvyw">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"
              data-oid="tyac-_n" />


            <Input
              type="search"
              placeholder="Search books, quizzes, topics..."
              className="pl-10 w-full"
              data-oid="ovyl.0p" />

          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-2" data-oid="-niv2zc">
          {/* Mobile search */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            data-oid="_43b4v4">

            <Search className="h-5 w-5" data-oid="m7tl6bv" />
          </Button>

          {/* Notifications */}
          <div className="relative" data-oid="j_danbo">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowNotifications(!showNotifications)}
              data-oid="pbsc-zg">

              <Bell className="h-5 w-5" data-oid="3ku31v." />
              <span
                className="absolute top-1 right-1 h-2 w-2 bg-accent-500 rounded-full"
                data-oid="._ajat8" />

            </Button>

            {showNotifications &&
            <div
              className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-neutral-200 overflow-hidden"
              data-oid="iy3oxwi">

                <div
                className="p-4 border-b border-neutral-200"
                data-oid="sg5orp_">

                  <h3
                  className="font-semibold text-neutral-900"
                  data-oid="dg9znac">

                    Notifications
                  </h3>
                </div>
                <div className="max-h-96 overflow-y-auto" data-oid="u_ax3v0">
                  <NotificationItem
                  title="Quiz Graded"
                  message="Your Physics Quiz has been graded"
                  time="5 min ago"
                  unread
                  data-oid="hrqu1uk" />


                  <NotificationItem
                  title="New Assignment"
                  message="Math Chapter 5 Quiz assigned"
                  time="1 hour ago"
                  unread
                  data-oid=".o4gd52" />


                  <NotificationItem
                  title="Book Uploaded"
                  message="Chemistry textbook processed successfully"
                  time="2 hours ago"
                  data-oid="gls.rsq" />

                </div>
                <div
                className="p-3 border-t border-neutral-200 text-center"
                data-oid="isdheqw">

                  <Link
                  href="/notifications"
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  data-oid="hg0cf0i">

                    View all notifications
                  </Link>
                </div>
              </div>
            }
          </div>

          {/* User menu */}
          <div className="relative" data-oid="vscw0.y">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 hover:bg-neutral-100 rounded-lg transition-colors"
              data-oid="jnzm_15">

              <div
                className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-medium"
                data-oid="y9okm58">

                JD
              </div>
              <span
                className="hidden md:block text-sm font-medium text-neutral-700"
                data-oid="a_.harv">

                John Doe
              </span>
            </button>

            {showUserMenu &&
            <div
              className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-neutral-200 overflow-hidden"
              data-oid="aui1jzq">

                <div
                className="p-4 border-b border-neutral-200"
                data-oid="3ohu-lt">

                  <p
                  className="font-semibold text-neutral-900"
                  data-oid="iqmutwq">

                    John Doe
                  </p>
                  <p className="text-sm text-neutral-600" data-oid="9.1kc43">
                    john@example.com
                  </p>
                </div>
                <div className="py-2" data-oid="galz4k9">
                  <MenuItem
                  icon={User}
                  label="Profile"
                  href="/profile"
                  data-oid="a00r:1l" />


                  <MenuItem
                  icon={Settings}
                  label="Settings"
                  href="/settings"
                  data-oid="z-.j5ye" />


                  <MenuItem
                  icon={HelpCircle}
                  label="Help & Support"
                  href="/help"
                  data-oid="64b:2gi" />

                </div>
                <div
                className="border-t border-neutral-200 py-2"
                data-oid="pikpgz3">

                  <MenuItem
                  icon={LogOut}
                  label="Logout"
                  href="/logout"
                  variant="danger"
                  data-oid="zvq6h8w" />

                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </header>);

}

interface NotificationItemProps {
  title: string;
  message: string;
  time: string;
  unread?: boolean;
}

function NotificationItem({
  title,
  message,
  time,
  unread
}: NotificationItemProps) {
  return (
    <div
      className={cn(
        "p-4 border-b border-neutral-100 hover:bg-neutral-50 cursor-pointer",
        unread && "bg-primary-50/50"
      )}
      data-oid="e37sf31">

      <div className="flex items-start gap-3" data-oid="ti2j-.z">
        {unread &&
        <div
          className="h-2 w-2 rounded-full bg-primary-600 mt-2"
          data-oid="-.ci:jm" />

        }
        <div className="flex-1 min-w-0" data-oid="x8m5t:q">
          <p
            className="font-medium text-sm text-neutral-900"
            data-oid="zbtpuww">

            {title}
          </p>
          <p className="text-sm text-neutral-600 mt-0.5" data-oid="32ngbii">
            {message}
          </p>
          <p className="text-xs text-neutral-500 mt-1" data-oid="wywsw76">
            {time}
          </p>
        </div>
      </div>
    </div>);

}

interface MenuItemProps {
  icon: React.ComponentType<{className?: string;}>;
  label: string;
  href: string;
  variant?: "default" | "danger";
}

function MenuItem({
  icon: Icon,
  label,
  href,
  variant = "default"
}: MenuItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-4 py-2 text-sm transition-colors",
        variant === "danger" ?
        "text-red-600 hover:bg-red-50" :
        "text-neutral-700 hover:bg-neutral-100"
      )}
      data-oid="0z7e-nz">

      <Icon className="h-4 w-4" data-oid="9qy5mod" />
      <span data-oid="amg8gw:">{label}</span>
    </Link>);

}