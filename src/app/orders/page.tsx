import Link from "next/link";
import { PlusCircle, Home, Building2, MapPin, Search } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { orders } from "@/lib/mock-data";

const statusConfig = {
  active: { label: "Active", variant: "success" as const },
  pending: { label: "Pending", variant: "warning" as const },
  closed: { label: "Closed", variant: "default" as const },
  cancelled: { label: "Cancelled", variant: "danger" as const },
};

const typeConfig = {
  sale: { label: "Sale", variant: "info" as const },
  rent: { label: "Rent", variant: "outline" as const },
};

const propertyIcons = {
  apartment: Home,
  house: Home,
  commercial: Building2,
  land: MapPin,
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function OrdersPage() {
  const activeCount = orders.filter((o) => o.status === "active").length;
  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const closedCount = orders.filter((o) => o.status === "closed").length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Orders</h1>
          <p className="text-sm text-zinc-500 mt-1">
            All property listings and transactions
          </p>
        </div>
        <Link
          href="/orders/new"
          className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
        >
          <PlusCircle className="h-4 w-4" />
          New Order
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-900/30">
                <Building2 className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{activeCount}</p>
                <p className="text-sm text-zinc-500">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-900/30">
                <Building2 className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{pendingCount}</p>
                <p className="text-sm text-zinc-500">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800">
                <Building2 className="h-5 w-5 text-zinc-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{closedCount}</p>
                <p className="text-sm text-zinc-500">Closed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Property Orders</CardTitle>
              <CardDescription>All listings, sales and rentals</CardDescription>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                placeholder="Search orders..."
                className="h-9 rounded-md border border-zinc-700 bg-zinc-800 pl-9 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500 w-60"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => {
                const statusCfg = statusConfig[order.status];
                const typeCfg = typeConfig[order.type];
                const Icon = propertyIcons[order.propertyType];
                return (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-900/30 text-blue-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium text-zinc-100">{order.title}</p>
                          <p className="text-xs text-zinc-500 capitalize">
                            {order.propertyType}
                            {order.area && ` · ${order.area} m²`}
                            {order.bedrooms && ` · ${order.bedrooms} bed`}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>
                      <Badge variant={typeCfg.variant}>{typeCfg.label}</Badge>
                    </TableCell>
                    <TableCell className="text-zinc-400">{order.location}</TableCell>
                    <TableCell>
                      <span className="font-semibold text-zinc-200">
                        {formatCurrency(order.price)}
                      </span>
                      {order.type === "rent" && (
                        <span className="text-xs text-zinc-500">/mo</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusCfg.variant}>{statusCfg.label}</Badge>
                    </TableCell>
                    <TableCell className="text-zinc-500">
                      {new Date(order.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
