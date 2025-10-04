"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  FileQuestion,
  Award,
  BarChart3,
  Users,
  ClipboardList,
  Settings,
  GraduationCap,
  FileText,
  PenTool } from
"lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{className?: string;}>;
  badge?: string;
}

const studentNavItems: NavItem[] = [
{ title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
{ title: "Library", href: "/library", icon: BookOpen },
{ title: "Quizzes", href: "/quizzes", icon: FileQuestion },
{ title: "Results", href: "/results", icon: Award },
{ title: "Study Tools", href: "/study-tools", icon: PenTool },
{ title: "Analytics", href: "/analytics", icon: BarChart3 }];


const teacherNavItems: NavItem[] = [
{ title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
{ title: "Library", href: "/library", icon: BookOpen },
{ title: "Create Quiz", href: "/create-quiz", icon: FileQuestion },
{ title: "My Quizzes", href: "/my-quizzes", icon: ClipboardList },
{ title: "Classes", href: "/classes", icon: Users },
{ title: "Grading", href: "/grading", icon: FileText, badge: "3" },
{ title: "Reports", href: "/reports", icon: BarChart3 }];


interface SidebarProps {
  userType?: "student" | "teacher";
  className?: string;
}

export function Sidebar({ userType = "student", className }: SidebarProps) {
  const pathname = usePathname();
  const navItems = userType === "teacher" ? teacherNavItems : studentNavItems;

  return (
    <aside
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r border-neutral-200 bg-white z-30 overflow-y-auto",
        className
      )}
      data-oid="kpgc27a">

      <div className="flex flex-col gap-2 p-4" data-oid="fbn6:-w">
        <div className="mb-4" data-oid="gto_kom">
          <div className="flex items-center gap-2 px-3 py-2" data-oid="7ubvj_o">
            <GraduationCap
              className="h-5 w-5 text-primary-600"
              data-oid="98mxwcr" />


            <span
              className="font-display font-semibold text-neutral-900"
              data-oid="izl0w:k">

              {userType === "teacher" ? "Teacher Portal" : "Student Portal"}
            </span>
          </div>
        </div>

        <nav className="space-y-1" data-oid=":_a_4h2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive ?
                  "bg-primary-50 text-primary-700" :
                  "text-neutral-700 hover:bg-neutral-100"
                )}
                data-oid="i4yivpg">

                <Icon
                  className={cn(
                    "h-5 w-5",
                    isActive ? "text-primary-600" : "text-neutral-500"
                  )}
                  data-oid="76ic_12" />


                <span className="flex-1" data-oid="x_iuor:">
                  {item.title}
                </span>
                {item.badge &&
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-xs text-white"
                  data-oid="gstjn87">

                    {item.badge}
                  </span>
                }
              </Link>);

          })}
        </nav>

        <div
          className="mt-auto pt-4 border-t border-neutral-200"
          data-oid="a.2u1i9">

          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100 transition-colors"
            data-oid="489q9iu">

            <Settings className="h-5 w-5 text-neutral-500" data-oid="nkk_y6_" />
            <span data-oid="nsox4cn">Settings</span>
          </Link>
        </div>
      </div>
    </aside>);

}