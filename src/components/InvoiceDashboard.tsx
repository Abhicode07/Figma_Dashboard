import { useState } from "react";
import { ArrowLeft, Plus, ChevronDown, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EnhancedChart } from "./ui/enhanced-chart";
import { CreateInvoiceForm } from "./CreateInvoiceForm";
import { InvoiceList } from "./InvoiceList";

interface Invoice {
  id: number;
  client: string;
  amount: string;
  date: string;
  status: string;
  invoiceNumber: string;
  dueDate: string;
}

const chartData = [
  { month: "Jan", income: 32.5, growth: 18.2, previousIncome: 27.5, target: 35.0 },
  { month: "Feb", income: 47.8, growth: 47.3, previousIncome: 32.5, target: 40.0 },
  { month: "Mar", income: 58.3, growth: 22.0, previousIncome: 47.8, target: 45.0 },
  { month: "Apr", income: 28.7, growth: -50.8, previousIncome: 58.3, target: 50.0 },
  { month: "May", income: 73.2, growth: 155.1, previousIncome: 28.7, target: 55.0 },
  { month: "Jun", income: 49.6, growth: -32.2, previousIncome: 73.2, target: 60.0 },
];

const initialInvoices: Invoice[] = [
  { id: 1, client: "Client Name", amount: "$1,25,000", date: "2024-06-15", status: "Update Status", invoiceNumber: "INV-001", dueDate: "2024-06-15" },
  { id: 2, client: "Client Name", amount: "$1,25,000", date: "2024-06-15", status: "Unpaid", invoiceNumber: "INV-002", dueDate: "2024-06-15" },
  { id: 3, client: "Income Trend", amount: "$1,25,000", date: "2024-06-15", status: "Overdue", invoiceNumber: "INV-003", dueDate: "2024-06-15" },
  { id: 4, client: "Income Trend", amount: "$1,25,000", date: "2024-06-15", status: "Paid", invoiceNumber: "INV-004", dueDate: "2024-06-15" },
  { id: 5, client: "Income Trend", amount: "$1,25,000", date: "2024-06-15", status: "Paid", invoiceNumber: "INV-005", dueDate: "2024-06-15" },
  { id: 6, client: "Income Trend", amount: "$1,25,000", date: "2024-06-15", status: "Pending Paid", invoiceNumber: "INV-006", dueDate: "2024-06-15" },
  { id: 7, client: "Income Trend", amount: "$1,25,000", date: "2024-06-15", status: "Paid", invoiceNumber: "INV-007", dueDate: "2024-06-15" },
  { id: 8, client: "Income Trend", amount: "$1,25,000", date: "2024-06-15", status: "Overdue", invoiceNumber: "INV-008", dueDate: "2024-06-15" },
  { id: 9, client: "Income Trend", amount: "$1,25,000", date: "2024-06-15", status: "Pending", invoiceNumber: "INV-009", dueDate: "2024-06-15" },
  { id: 10, client: "Income Trend", amount: "$1,25,000", date: "2024-06-15", status: "Draft", invoiceNumber: "INV-010", dueDate: "2024-06-15" },
  { id: 11, client: "Income Trend", amount: "$1,25,000", date: "2024-06-15", status: "Paid", invoiceNumber: "INV-011", dueDate: "2024-06-15" },
];

const getStatusVariant = (status: string) => {
  switch (status.toLowerCase()) {
    case "paid":
      return "success";
    case "overdue":
      return "danger";
    case "pending paid":
    case "pending":
      return "warning";
    case "draft":
      return "secondary";
    case "unpaid":
      return "info";
    default:
      return "primary";
  }
};

export const InvoiceDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("3Months");
  const [currentView, setCurrentView] = useState<"dashboard" | "create" | "list">("dashboard");
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);

  const handleCreateInvoice = () => {
    setCurrentView("create");
  };

  const handleSaveInvoice = (newInvoice: any) => {
    const invoice: Invoice = {
      id: Date.now(),
      client: newInvoice.clientName,
      amount: `$${newInvoice.total.toFixed(2)}`,
      date: newInvoice.issueDate.toISOString().split('T')[0],
      status: newInvoice.status,
      invoiceNumber: newInvoice.invoiceNumber,
      dueDate: newInvoice.dueDate.toISOString().split('T')[0]
    };
    
    setInvoices([invoice, ...invoices]);
    setCurrentView("dashboard");
  };

  const handleEditInvoice = (invoice: Invoice) => {
    setEditingInvoice(invoice);
    setCurrentView("create");
  };

  const handleDeleteInvoice = (id: number) => {
    setInvoices(invoices.filter(inv => inv.id !== id));
  };

  const handleUpdateStatus = (id: number, status: string) => {
    setInvoices(invoices.map(inv => 
      inv.id === id ? { ...inv, status } : inv
    ));
  };

  const handleBackToDashboard = () => {
    setCurrentView("dashboard");
    setEditingInvoice(null);
  };

  if (currentView === "create") {
    return (
      <CreateInvoiceForm 
        onBack={handleBackToDashboard}
        onSave={handleSaveInvoice}
      />
    );
  }

  if (currentView === "list") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary-light to-background">
        <div className="flex items-center justify-between p-4 pt-12">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={handleBackToDashboard} className="text-primary">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold text-foreground">All Invoices</h1>
          </div>
          <Button onClick={handleCreateInvoice} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Invoice
          </Button>
        </div>
        <div className="px-4">
          <InvoiceList 
            invoices={invoices}
            onEditInvoice={handleEditInvoice}
            onDeleteInvoice={handleDeleteInvoice}
            onUpdateStatus={handleUpdateStatus}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-light to-background">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-12">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-primary">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">Dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5 text-muted-foreground" />
          </Button>
          <div className="w-8 h-8 rounded-full bg-primary overflow-hidden">
            <img 
              src="/api/placeholder/32/32" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Create New Invoice Card */}
      <div className="px-4 mb-6">
        <Card className="bg-muted border-0 shadow-sm cursor-pointer hover:shadow-md transition-shadow" onClick={handleCreateInvoice}>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full border-2 border-primary bg-background flex items-center justify-center mx-auto mb-4">
              <Plus className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-primary mb-2">Create New Invoice</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Start by creating and sending new invoice
            </p>
            <p className="text-xs text-muted-foreground">
              Or Upload an existing invoice and set payment reminder
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Time Period Selector */}
      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-foreground">Time Period</span>
          <span className="text-xs text-muted-foreground">dd:mm:yyyy - dd:mm:yyyy</span>
        </div>
        <div className="flex gap-2">
          {["1Month", "3Months", "1Year"].map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPeriod(period)}
              className={selectedPeriod === period ? "bg-primary text-primary-foreground" : ""}
            >
              {period}
            </Button>
          ))}
          <Button variant="outline" size="sm">
            <span>Custom</span>
          </Button>
        </div>
      </div>

      {/* Financial Metrics */}
      <div className="px-4 mb-6 space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Total Earnings</p>
          <p className="text-2xl font-bold text-foreground">$1,25,000</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Payment Awaited</p>
            <p className="text-lg font-semibold text-foreground">$25,000</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Payment Overdue</p>
            <p className="text-lg font-semibold text-foreground">$25,000</p>
          </div>
        </div>
      </div>

      {/* Enhanced Income Trend Chart */}
      <div className="px-4 mb-6">
        <EnhancedChart 
          data={chartData}
          title="Revenue Analytics"
          description="Monthly performance with growth trends and target comparison"
          showTarget={true}
          targetValue={50}
          className="shadow-xl"
        />
      </div>

      {/* Invoices List */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-foreground">Your Invoices</h3>
          <Button variant="ghost" size="sm" onClick={() => setCurrentView("list")}>
            View All
          </Button>
        </div>
        <div className="space-y-3">
          {invoices.slice(0, 5).map((invoice) => (
            <Card key={invoice.id} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">{invoice.client}</p>
                    <p className="text-sm font-semibold text-foreground">{invoice.amount}</p>
                    <p className="text-xs text-muted-foreground">Due: {invoice.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusVariant(invoice.status)} className="text-xs px-3 py-1">
                      {invoice.status}
                    </Badge>
                    {(invoice.status === "Overdue" || invoice.status === "Pending") && (
                      <Bell className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {invoices.length > 5 && (
          <div className="mt-4 text-center">
            <Button variant="outline" onClick={() => setCurrentView("list")}>
              View All {invoices.length} Invoices
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};