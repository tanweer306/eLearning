"use client";

import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription } from
"@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  FileQuestion,
  BookOpen,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Upload,
  Plus } from
"lucide-react";

export default function TeacherDashboardPage() {
  return (
    <div className="min-h-screen bg-neutral-50" data-oid="cpp7u4p">
      <Header data-oid="5s52-1y" />
      <Sidebar userType="teacher" data-oid="ra_i0:d" />

      <main className="ml-64 mt-16 p-6" data-oid=".evmlhv">
        <div className="max-w-7xl mx-auto space-y-6" data-oid="q8qgivl">
          {/* Welcome Section */}
          <div className="flex items-center justify-between" data-oid="he25ygs">
            <div data-oid="gg7t9r4">
              <h1
                className="text-3xl font-display font-bold text-neutral-900"
                data-oid="0qww0dy">

                Welcome, Prof. Johnson! 👨‍🏫
              </h1>
              <p className="text-neutral-600 mt-1" data-oid="v52h0w.">
                Here's an overview of your classes and student performance
              </p>
            </div>
            <div className="flex gap-3" data-oid="q1gck_q">
              <Button variant="outline" size="lg" data-oid="9aeb2xh">
                <Upload className="mr-2 h-5 w-5" data-oid="yrzmv00" />
                Upload Book
              </Button>
              <Button size="lg" data-oid="pexgl3m">
                <Plus className="mr-2 h-5 w-5" data-oid="furn1wx" />
                Create Quiz
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            data-oid="45:qesm">

            <StatsCard
              title="Total Students"
              value="156"
              change="+12 this month"
              icon={Users}
              color="primary"
              data-oid="hz64x9r" />


            <StatsCard
              title="Active Classes"
              value="5"
              change="2 new this semester"
              icon={BookOpen}
              color="secondary"
              data-oid="wnwr5ab" />


            <StatsCard
              title="Quizzes Created"
              value="48"
              change="+8 this week"
              icon={FileQuestion}
              color="accent"
              data-oid="u.-2zoz" />


            <StatsCard
              title="Avg Class Performance"
              value="84%"
              change="+5% from last month"
              icon={BarChart3}
              color="secondary"
              data-oid="8hk8:rz" />

          </div>

          <div className="grid lg:grid-cols-3 gap-6" data-oid="_179oh3">
            {/* Classes Overview */}
            <Card className="lg:col-span-2" data-oid="cz7imvc">
              <CardHeader data-oid="g79tcso">
                <CardTitle data-oid="b60cxlh">My Classes</CardTitle>
                <CardDescription data-oid="xe50jul">
                  Quick overview of all your classes
                </CardDescription>
              </CardHeader>
              <CardContent data-oid="-7h_-dm">
                <div className="space-y-4" data-oid="sfq-i:b">
                  <ClassCard
                    name="Grade 10 - Mathematics"
                    students={32}
                    avgScore={87}
                    pendingAssignments={3}
                    color="from-blue-500 to-blue-600"
                    data-oid="3n5ejcw" />


                  <ClassCard
                    name="Grade 11 - Advanced Math"
                    students={28}
                    avgScore={82}
                    pendingAssignments={5}
                    color="from-purple-500 to-purple-600"
                    data-oid="cm9zq96" />


                  <ClassCard
                    name="Grade 12 - Calculus"
                    students={25}
                    avgScore={79}
                    pendingAssignments={2}
                    color="from-green-500 to-green-600"
                    data-oid="z29m5pj" />


                  <ClassCard
                    name="Grade 9 - Algebra"
                    students={35}
                    avgScore={85}
                    pendingAssignments={4}
                    color="from-orange-500 to-orange-600"
                    data-oid="k:ygg75" />

                </div>
              </CardContent>
            </Card>

            {/* Pending Grading */}
            <Card data-oid=":y_4zhc">
              <CardHeader data-oid="nmc0h62">
                <CardTitle data-oid="j1dr3pj">Pending Grading</CardTitle>
                <CardDescription data-oid="hnozrez">
                  Submissions awaiting review
                </CardDescription>
              </CardHeader>
              <CardContent data-oid="-8rl0cd">
                <div className="space-y-3" data-oid="sall6ua">
                  <PendingItem
                    quiz="Algebra Quiz"
                    submissions={12}
                    dueDate="Today"
                    priority="high"
                    data-oid=":dyd3r3" />


                  <PendingItem
                    quiz="Geometry Test"
                    submissions={8}
                    dueDate="Tomorrow"
                    priority="medium"
                    data-oid="v_vpycp" />


                  <PendingItem
                    quiz="Calculus Practice"
                    submissions={15}
                    dueDate="In 3 days"
                    priority="low"
                    data-oid="wyfrxe-" />

                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  data-oid="jr46ju6">

                  View All Submissions
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity & Class Performance */}
          <div className="grid lg:grid-cols-2 gap-6" data-oid="-n1mkmr">
            <Card data-oid="wplwuha">
              <CardHeader data-oid="sx4k_7e">
                <CardTitle data-oid="4el6m5j">
                  Recent Student Submissions
                </CardTitle>
                <CardDescription data-oid="86ybgyd">
                  Latest quiz completions
                </CardDescription>
              </CardHeader>
              <CardContent data-oid="3nrnwid">
                <div className="space-y-3" data-oid="-pl2bgj">
                  <SubmissionItem
                    student="Emily Chen"
                    quiz="Physics Chapter 5"
                    score={92}
                    time="10 mins ago"
                    status="completed"
                    data-oid="1:glw56" />


                  <SubmissionItem
                    student="Michael Brown"
                    quiz="Math Algebra"
                    score={85}
                    time="25 mins ago"
                    status="completed"
                    data-oid="gmofsq-" />


                  <SubmissionItem
                    student="Sarah Johnson"
                    quiz="Chemistry Quiz"
                    score={null}
                    time="1 hour ago"
                    status="pending"
                    data-oid="i9hl_73" />


                  <SubmissionItem
                    student="David Lee"
                    quiz="Biology Test"
                    score={78}
                    time="2 hours ago"
                    status="completed"
                    data-oid="s:t5joh" />

                </div>
              </CardContent>
            </Card>

            <Card data-oid="qurbjdb">
              <CardHeader data-oid="1apje72">
                <CardTitle data-oid="33d-8rn">
                  Class Performance Comparison
                </CardTitle>
                <CardDescription data-oid="dp1cq6d">
                  Average scores across classes
                </CardDescription>
              </CardHeader>
              <CardContent data-oid="qk0-7mp">
                <div className="space-y-4" data-oid="p5fcetz">
                  <ClassPerformanceBar
                    class="Grade 10 Math"
                    score={87}
                    students={32}
                    data-oid="7ti_8lm" />


                  <ClassPerformanceBar
                    class="Grade 11 Math"
                    score={82}
                    students={28}
                    data-oid="o.fyiq4" />


                  <ClassPerformanceBar
                    class="Grade 12 Calculus"
                    score={79}
                    students={25}
                    data-oid="flo:rjk" />


                  <ClassPerformanceBar
                    class="Grade 9 Algebra"
                    score={85}
                    students={35}
                    data-oid="knnkfbi" />

                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card data-oid="f.peyqr">
            <CardHeader data-oid="w10m3o7">
              <CardTitle data-oid="sp6qak4">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent data-oid="itt-oki">
              <div
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                data-oid="jr.dcyk">

                <QuickActionButton
                  icon={Plus}
                  label="Create Quiz"
                  description="Generate new quiz"
                  data-oid="q:8xq.h" />


                <QuickActionButton
                  icon={Upload}
                  label="Upload Book"
                  description="Add study material"
                  data-oid="8odb.kf" />


                <QuickActionButton
                  icon={CheckCircle}
                  label="Grade Submissions"
                  description="Review student work"
                  data-oid="1y:peyv" />


                <QuickActionButton
                  icon={BarChart3}
                  label="View Reports"
                  description="Class analytics"
                  data-oid="ud45ebl" />

              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>);

}

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ComponentType<{className?: string;}>;
  color: "primary" | "secondary" | "accent";
}

function StatsCard({
  title,
  value,
  change,
  icon: Icon,
  color
}: StatsCardProps) {
  const colorClasses = {
    primary: "from-primary-500 to-primary-600",
    secondary: "from-secondary-500 to-secondary-600",
    accent: "from-accent-500 to-accent-600"
  };

  return (
    <Card data-oid=":9ejezo">
      <CardContent className="pt-6" data-oid="yp_6au5">
        <div className="flex items-start justify-between" data-oid="tfe:0b-">
          <div className="flex-1" data-oid="o8-6pah">
            <p
              className="text-sm font-medium text-neutral-600"
              data-oid="4q-9-ba">

              {title}
            </p>
            <p
              className="text-3xl font-bold text-neutral-900 mt-2"
              data-oid="7t:mdy5">

              {value}
            </p>
            <p
              className="text-xs text-neutral-500 mt-2 flex items-center gap-1"
              data-oid=".iruldz">

              <TrendingUp className="h-3 w-3" data-oid="josag34" />
              {change}
            </p>
          </div>
          <div
            className={`h-12 w-12 rounded-lg bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center`}
            data-oid="7hgd5e6">

            <Icon className="h-6 w-6 text-white" data-oid="gsrxcx9" />
          </div>
        </div>
      </CardContent>
    </Card>);

}

interface ClassCardProps {
  name: string;
  students: number;
  avgScore: number;
  pendingAssignments: number;
  color: string;
}

function ClassCard({
  name,
  students,
  avgScore,
  pendingAssignments,
  color
}: ClassCardProps) {
  return (
    <div
      className="flex items-center gap-4 p-4 rounded-lg border border-neutral-200 hover:border-primary-300 hover:bg-primary-50/30 transition-all group cursor-pointer"
      data-oid=".z1zcbp">

      <div
        className={`h-16 w-16 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}
        data-oid="y659f.h">

        <BookOpen className="h-8 w-8 text-white" data-oid="6el:v:x" />
      </div>

      <div className="flex-1 min-w-0" data-oid="7xk8lnv">
        <h3 className="font-semibold text-neutral-900 mb-1" data-oid="h-z8fje">
          {name}
        </h3>
        <div
          className="flex items-center gap-4 text-sm text-neutral-600"
          data-oid="d9c-0xu">

          <span className="flex items-center gap-1" data-oid="cq58hy8">
            <Users className="h-3 w-3" data-oid="uwaza5j" />
            {students} students
          </span>
          <span className="flex items-center gap-1" data-oid="-:qgo67">
            <TrendingUp className="h-3 w-3" data-oid=":stwmbn" />
            {avgScore}% avg
          </span>
        </div>
      </div>

      {pendingAssignments > 0 &&
      <Badge variant="accent" data-oid="ofu5yhc">
          {pendingAssignments} pending
        </Badge>
      }

      <Button
        size="sm"
        variant="outline"
        className="opacity-0 group-hover:opacity-100 transition-opacity"
        data-oid="454-:8s">

        View Class
      </Button>
    </div>);

}

interface PendingItemProps {
  quiz: string;
  submissions: number;
  dueDate: string;
  priority: "high" | "medium" | "low";
}

function PendingItem({
  quiz,
  submissions,
  dueDate,
  priority
}: PendingItemProps) {
  const priorityConfig = {
    high: { color: "text-red-600", bg: "bg-red-50", dot: "bg-red-500" },
    medium: {
      color: "text-accent-600",
      bg: "bg-accent-50",
      dot: "bg-accent-500"
    },
    low: {
      color: "text-secondary-600",
      bg: "bg-secondary-50",
      dot: "bg-secondary-500"
    }
  };

  const config = priorityConfig[priority];

  return (
    <div
      className={`p-3 rounded-lg ${config.bg} cursor-pointer hover:shadow-md transition-shadow`}
      data-oid="k_fv0nn">

      <div className="flex items-start justify-between mb-2" data-oid="xpb2qw1">
        <h4 className="font-medium text-neutral-900" data-oid="pm.a3qo">
          {quiz}
        </h4>
        <div
          className={`h-2 w-2 rounded-full ${config.dot}`}
          data-oid="fw:7znq" />

      </div>
      <p className="text-sm text-neutral-600 mb-1" data-oid=":oycmpe">
        {submissions} submissions
      </p>
      <p
        className="text-xs text-neutral-500 flex items-center gap-1"
        data-oid="qr7_o1u">

        <Clock className="h-3 w-3" data-oid="fn:ou1m" />
        Due {dueDate}
      </p>
    </div>);

}

interface SubmissionItemProps {
  student: string;
  quiz: string;
  score: number | null;
  time: string;
  status: "completed" | "pending";
}

function SubmissionItem({
  student,
  quiz,
  score,
  time,
  status
}: SubmissionItemProps) {
  return (
    <div
      className="flex items-center gap-3 p-3 rounded-lg hover:bg-neutral-50 transition-colors"
      data-oid="e88-p5i">

      <div
        className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-medium"
        data-oid=".kfm-.6">

        {student.
        split(" ").
        map((n) => n[0]).
        join("")}
      </div>
      <div className="flex-1 min-w-0" data-oid="eltvwgq">
        <p className="font-medium text-neutral-900" data-oid="lclts3-">
          {student}
        </p>
        <p className="text-sm text-neutral-600" data-oid="fj9cukd">
          {quiz}
        </p>
        <p className="text-xs text-neutral-500" data-oid="xcx.2au">
          {time}
        </p>
      </div>
      {status === "completed" && score !== null ?
      <Badge
        variant={
        score >= 85 ? "secondary" : score >= 70 ? "primary" : "accent"
        }
        data-oid="k9fvsv-">

          {score}%
        </Badge> :

      <Badge variant="accent" data-oid="ua_orm4">
          <AlertCircle className="h-3 w-3 mr-1" data-oid="r.:g8w4" />
          Pending
        </Badge>
      }
    </div>);

}

interface ClassPerformanceBarProps {
  class: string;
  score: number;
  students: number;
}

function ClassPerformanceBar({
  class: className,
  score,
  students
}: ClassPerformanceBarProps) {
  const getColor = (score: number) => {
    if (score >= 85) return "bg-secondary-500";
    if (score >= 70) return "bg-primary-500";
    return "bg-accent-500";
  };

  return (
    <div data-oid="xd:o:k:">
      <div
        className="flex items-center justify-between mb-2"
        data-oid="sdmc2iw">

        <div data-oid="g8v:t1p">
          <p className="font-medium text-neutral-900" data-oid="jb169fk">
            {className}
          </p>
          <p className="text-xs text-neutral-500" data-oid="ytmbpui">
            {students} students
          </p>
        </div>
        <span className="font-semibold text-neutral-900" data-oid="9n0p98l">
          {score}%
        </span>
      </div>
      <div
        className="h-2 bg-neutral-100 rounded-full overflow-hidden"
        data-oid="t1zf_ii">

        <div
          className={`h-full ${getColor(score)} rounded-full transition-all`}
          style={{ width: `${score}%` }}
          data-oid="p-:l5bh" />

      </div>
    </div>);

}

interface QuickActionButtonProps {
  icon: React.ComponentType<{className?: string;}>;
  label: string;
  description: string;
}

function QuickActionButton({
  icon: Icon,
  label,
  description
}: QuickActionButtonProps) {
  return (
    <button
      className="p-4 rounded-lg border-2 border-neutral-200 hover:border-primary-300 hover:bg-primary-50 transition-all text-left group"
      data-oid="nrayy:_">

      <Icon
        className="h-8 w-8 text-primary-600 mb-3 group-hover:scale-110 transition-transform"
        data-oid="r4ihg3z" />


      <p className="font-medium text-neutral-900" data-oid="b1t60_a">
        {label}
      </p>
      <p className="text-xs text-neutral-600 mt-1" data-oid="r-2hord">
        {description}
      </p>
    </button>);

}