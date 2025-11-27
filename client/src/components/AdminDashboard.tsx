import { useState } from "react";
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
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Users, Clock, CheckCircle, XCircle, Search, MoreHorizontal, Eye, FileCheck, Calendar } from "lucide-react";

interface Pendaftar {
  id: string;
  nama: string;
  email: string;
  tanggalDaftar: string;
  program: string;
  status: "pending" | "verifikasi" | "jadwal_tes" | "lulus" | "ditolak";
}

const mockPendaftar: Pendaftar[] = [
  { id: "PSB-001", nama: "Ahmad Fauzi", email: "ahmad@email.com", tanggalDaftar: "15 Nov 2025", program: "Tahfidz", status: "pending" },
  { id: "PSB-002", nama: "Fatimah Azzahra", email: "fatimah@email.com", tanggalDaftar: "14 Nov 2025", program: "Kitab Kuning", status: "verifikasi" },
  { id: "PSB-003", nama: "Muhammad Rizki", email: "rizki@email.com", tanggalDaftar: "13 Nov 2025", program: "Reguler", status: "jadwal_tes" },
  { id: "PSB-004", nama: "Aisyah Putri", email: "aisyah@email.com", tanggalDaftar: "12 Nov 2025", program: "Tahfidz", status: "lulus" },
  { id: "PSB-005", nama: "Umar Hakim", email: "umar@email.com", tanggalDaftar: "11 Nov 2025", program: "Reguler", status: "ditolak" },
];

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  verifikasi: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  jadwal_tes: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  lulus: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  ditolak: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const statusLabels: Record<string, string> = {
  pending: "Menunggu",
  verifikasi: "Verifikasi",
  jadwal_tes: "Jadwal Tes",
  lulus: "Lulus",
  ditolak: "Ditolak",
};

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredData = mockPendaftar.filter((p) => {
    const matchSearch = p.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === "all" || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const stats = {
    total: mockPendaftar.length,
    pending: mockPendaftar.filter((p) => p.status === "pending").length,
    lulus: mockPendaftar.filter((p) => p.status === "lulus").length,
    ditolak: mockPendaftar.filter((p) => p.status === "ditolak").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard Admin</h1>
        <p className="text-muted-foreground">Kelola pendaftaran santri baru</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Pendaftar</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Gelombang 1</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Menunggu Verifikasi</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">Perlu ditindaklanjuti</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Diterima</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.lulus}</div>
            <p className="text-xs text-muted-foreground">Lulus seleksi</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ditolak</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.ditolak}</div>
            <p className="text-xs text-muted-foreground">Tidak memenuhi syarat</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Pendaftar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari nama atau ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-pendaftar"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]" data-testid="select-filter-status">
                <SelectValue placeholder="Filter status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="pending">Menunggu</SelectItem>
                <SelectItem value="verifikasi">Verifikasi</SelectItem>
                <SelectItem value="jadwal_tes">Jadwal Tes</SelectItem>
                <SelectItem value="lulus">Lulus</SelectItem>
                <SelectItem value="ditolak">Ditolak</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead className="hidden md:table-cell">Email</TableHead>
                  <TableHead className="hidden sm:table-cell">Tanggal</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((pendaftar) => (
                  <TableRow key={pendaftar.id} data-testid={`row-pendaftar-${pendaftar.id}`}>
                    <TableCell className="font-medium">{pendaftar.id}</TableCell>
                    <TableCell>{pendaftar.nama}</TableCell>
                    <TableCell className="hidden md:table-cell">{pendaftar.email}</TableCell>
                    <TableCell className="hidden sm:table-cell">{pendaftar.tanggalDaftar}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{pendaftar.program}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[pendaftar.status]}>
                        {statusLabels[pendaftar.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost" data-testid={`button-action-${pendaftar.id}`}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <Eye className="h-4 w-4" />
                            Lihat Detail
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <FileCheck className="h-4 w-4" />
                            Verifikasi
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Calendar className="h-4 w-4" />
                            Jadwalkan Tes
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredData.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Tidak ada data yang ditemukan
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
