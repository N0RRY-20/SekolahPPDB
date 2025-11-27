import StatusTracker from "../StatusTracker";

export default function StatusTrackerExample() {
  return (
    <StatusTracker
      currentStatus="verifikasi"
      dates={{
        daftar: "15 Nov 2025",
        verifikasi: "18 Nov 2025",
        jadwal_tes: "",
        hasil_tes: "",
        diterima: "",
        ditolak: "",
      }}
    />
  );
}
