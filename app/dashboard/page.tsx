"use client";

import { useState } from "react";
import { 
  Users, 
  Briefcase, 
  CheckCircle2, 
  BarChart3, 
  MessageSquare, 
  FileText,
  Plus,
  Search,
  MoreVertical,
  TrendingUp,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Agency Dashboard</h1>
          <p className="text-slate-500">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Export Report</Button>
          <Button className="bg-teal-600 hover:bg-teal-700">
            <Plus className="mr-2 h-4 w-4" /> New Project
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Active Clients" 
          value="24" 
          change="+2 this month" 
          icon={<Users className="h-5 w-5 text-teal-600" />} 
        />
        <StatCard 
          title="Active Projects" 
          value="12" 
          change="+3 this week" 
          icon={<Briefcase className="h-5 w-5 text-teal-600" />} 
        />
        <StatCard 
          title="Revenue (MTD)" 
          value="$45,200" 
          change="+12% vs last month" 
          icon={<TrendingUp className="h-5 w-5 text-teal-600" />} 
        />
        <StatCard 
          title="Avg. Completion" 
          value="8.4 days" 
          change="-1.2 days" 
          icon={<Clock className="h-5 w-5 text-teal-600" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Projects Table */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Projects</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search projects..." className="pl-8" />
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project Name</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <ProjectRow 
                  name="Website Redesign" 
                  client="Acme Corp" 
                  status="In Progress" 
                  date="Jan 15, 2026" 
                  statusColor="bg-blue-100 text-blue-700"
                />
                <ProjectRow 
                  name="SEO Campaign" 
                  client="Global Tech" 
                  status="Planning" 
                  date="Jan 20, 2026" 
                  statusColor="bg-slate-100 text-slate-700"
                />
                <ProjectRow 
                  name="Social Media Mgmt" 
                  client="Fresh Foods" 
                  status="Completed" 
                  date="Dec 28, 2025" 
                  statusColor="bg-green-100 text-green-700"
                />
                <ProjectRow 
                  name="Brand Identity" 
                  client="Skyline Real Estate" 
                  status="On Hold" 
                  date="Feb 05, 2026" 
                  statusColor="bg-amber-100 text-amber-700"
                />
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <ActivityItem 
                user="Sarah Miller" 
                action="uploaded a new contract for" 
                target="Acme Corp" 
                time="2 hours ago" 
              />
              <ActivityItem 
                user="John Davis" 
                action="completed task 'Homepage Mockup' in" 
                target="Website Redesign" 
                time="4 hours ago" 
              />
              <ActivityItem 
                user="System" 
                action="sent invoice #INV-2025-042 to" 
                target="Global Tech" 
                time="Yesterday" 
              />
              <ActivityItem 
                user="Sarah Miller" 
                action="added a new lead" 
                target="Innovate AI" 
                time="Yesterday" 
              />
            </div>
            <Button variant="ghost" className="w-full mt-6 text-teal-600 hover:text-teal-700 hover:bg-teal-50">
              View All Activity
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, icon }: { title: string, value: string, change: string, icon: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-teal-50 rounded-lg">
            {icon}
          </div>
          <Badge variant="secondary" className="text-xs font-normal text-slate-500">
            {change}
          </Badge>
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectRow({ name, client, status, date, statusColor }: { name: string, client: string, status: string, date: string, statusColor: string }) {
  return (
    <TableRow>
      <TableCell className="font-medium">{name}</TableCell>
      <TableCell>{client}</TableCell>
      <TableCell>
        <Badge className={`font-normal ${statusColor} border-none`}>
          {status}
        </Badge>
      </TableCell>
      <TableCell className="text-slate-500">{date}</TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="icon">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
}

function ActivityItem({ user, action, target, time }: { user: string, action: string, target: string, time: string }) {
  return (
    <div className="flex gap-3 text-sm">
      <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 shrink-0">
        {user[0]}
      </div>
      <div>
        <p className="text-slate-900">
          <span className="font-semibold">{user}</span> {action} <span className="font-semibold text-teal-600">{target}</span>
        </p>
        <p className="text-slate-500 text-xs mt-1">{time}</p>
      </div>
    </div>
  );
}
