import { useState } from "react";
import { ChevronDown, Search, Filter, MoreVertical, Edit, Trash2, Send, Eye, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

interface Invoice {
  id: number;
  client: string;
  amount: string;
  date: string;
  status: string;
  invoiceNumber: string;
  dueDate: string;
}

interface InvoiceListProps {
  invoices: Invoice[];
  onEditInvoice: (invoice: Invoice) => void;
  onDeleteInvoice: (id: number) => void;
  onUpdateStatus: (id: number, status: string) => void;
}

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
    case "sent":
      return "info";
    default:
      return "primary";
  }
};

export const InvoiceList = ({ invoices, onEditInvoice, onDeleteInvoice, onUpdateStatus }: InvoiceListProps) => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const filteredAndSortedInvoices = invoices
    .filter(invoice => {
      const matchesSearch = invoice.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || invoice.status.toLowerCase() === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "amount":
          return parseFloat(b.amount.replace(/[$,]/g, '')) - parseFloat(a.amount.replace(/[$,]/g, ''));
        case "client":
          return a.client.localeCompare(b.client);
        case "status":
          return a.status.localeCompare(b.status);
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

  const handleStatusUpdate = (id: number, newStatus: string) => {
    onUpdateStatus(id, newStatus);
    toast({
      title: "Status Updated",
      description: `Invoice status changed to ${newStatus}`,
    });
  };

  const handleDelete = (id: number) => {
    onDeleteInvoice(id);
    toast({
      title: "Invoice Deleted",
      description: "The invoice has been deleted successfully",
    });
  };

  const handleSendInvoice = (invoice: Invoice) => {
    toast({
      title: "Invoice Sent",
      description: `Invoice ${invoice.invoiceNumber} has been sent to ${invoice.client}`,
    });
  };

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search invoices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Sort by Date</SelectItem>
              <SelectItem value="amount">Sort by Amount</SelectItem>
              <SelectItem value="client">Sort by Client</SelectItem>
              <SelectItem value="status">Sort by Status</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Invoice List Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-foreground">
          Your Invoices ({filteredAndSortedInvoices.length})
        </h3>
        <ChevronDown className="h-5 w-5 text-muted-foreground" />
      </div>

      {/* Invoice Cards */}
      <div className="space-y-3">
        {filteredAndSortedInvoices.map((invoice) => (
          <Card key={invoice.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground text-sm">{invoice.client}</p>
                    <span className="text-xs text-muted-foreground">#{invoice.invoiceNumber}</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">{invoice.amount}</p>
                  <p className="text-xs text-muted-foreground">{invoice.date}</p>
                  <p className="text-xs text-muted-foreground">Due: {invoice.dueDate}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant={getStatusVariant(invoice.status)} className="text-xs px-3 py-1">
                    {invoice.status}
                  </Badge>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => {}}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEditInvoice(invoice)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Invoice
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleSendInvoice(invoice)}>
                        <Send className="h-4 w-4 mr-2" />
                        Send Invoice
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => {}}>
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleStatusUpdate(invoice.id, "paid")}
                        disabled={invoice.status === "paid"}
                      >
                        Mark as Paid
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleDelete(invoice.id)} 
                        className="text-danger focus:text-danger"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAndSortedInvoices.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No invoices found matching your criteria</p>
        </div>
      )}
    </div>
  );
};