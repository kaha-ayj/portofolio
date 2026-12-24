import lapanginHome from "../assets/lapangin-home.jpg";
import lapanginBooking from "../assets/lapangin-booking.jpg";
import lapanginList from "../assets/lapangin-list.jpg";
import petengHome from "../assets/peteng-home.jpg";
import petengReport from "../assets/peteng-report.jpg";
import petengRoute from "../assets/peteng-route.jpg";
import kahaHima from "../assets/kaha_hima.jpg";
import kahaPopi from "../assets/kaha_popi.jpg";
import robotConcept from "../assets/robot_concept.jpeg";
import medaliRobot from "../assets/medali_robot_concept.jpeg";

export type NavItem = {
  id: string;
  label: string;
};

export const navItems: NavItem[] = [
  { id: "tentang", label: "Tentang" },
  { id: "proyek", label: "Proyek" },
  { id: "keahlian", label: "Keahlian" },
  { id: "pengalaman", label: "Pengalaman" },
  { id: "organisasi", label: "Organisasi" },
  { id: "pencapaian", label: "Pencapaian" },
  { id: "kontak", label: "Kontak" },
];

export const sectionIds = navItems.map((item) => item.id);

export const heroRoles = [
  "Frontend Developer",
  "Backend Developer",
  "Mobile Developer",
  "Software Engineer",
];

export type ProjectImage = {
  src: string;
  alt: string;
};

export type Project = {
  id: string;
  number: string;
  title: string;
  year: string;
  categories: string[];
  summary: string;
  description: string;
  features: string[];
  tech: string[];
  images: ProjectImage[];
  demoUrl?: string;
  repoUrl?: string;
  repoLabel?: string;
};

export const projects: Project[] = [
  {
    id: "lapangin-aja",
    number: "01",
    title: "Lapangin.Aja",
    year: "2025",
    categories: ["Aplikasi Web", "Aplikasi Mobile"],
    summary:
      "Aplikasi penyewaan lapangan badminton yang memudahkan pengguna menemukan lapangan, mengecek ketersediaan jadwal, dan melakukan booking secara real-time dalam satu platform.",
    description:
      "Lapangin.Aja adalah platform penyewaan lapangan badminton yang menyatukan pencarian lapangan, pengecekan jadwal, dan proses booking dalam satu alur. Pengguna dapat melihat informasi lapangan tanpa harus menghubungi pengelola satu per satu, sementara data pemesanan dikelola melalui API backend Laravel dengan basis data MySQL yang dijalankan melalui Laragon.",
    features: [
      "Pencarian lapangan badminton dari satu platform.",
      "Pengecekan ketersediaan jadwal sebelum melakukan booking.",
      "Alur pemesanan lapangan yang ringkas dan terpusat.",
      "Aplikasi mobile Flutter yang terhubung dengan API Laravel.",
    ],
    tech: ["Laravel", "Flutter", "MySQL", "Laragon"],
    images: [
      { src: lapanginHome, alt: "Halaman beranda aplikasi Lapangin.Aja" },
      { src: lapanginBooking, alt: "Halaman booking lapangan pada Lapangin.Aja" },
      { src: lapanginList, alt: "Daftar lapangan pada aplikasi Lapangin.Aja" },
    ],
    repoUrl: "https://github.com/reinayla-amaria/LapanginAja.git",
    repoLabel: "Repository FrontEnd",
  },
  {
    id: "peteng",
    number: "02",
    title: "Peteng",
    year: "2025",
    categories: ["Aplikasi Web", "Aplikasi Mobile"],
    summary:
      "Sistem pemetaan area rawan gelap yang membantu masyarakat melaporkan kondisi lingkungan, melihat titik rawan, dan mendapatkan rekomendasi rute yang lebih aman untuk meningkatkan keamanan di Kabupaten Indramayu.",
    description:
      "Peteng adalah sistem pemetaan area rawan gelap yang dibangun untuk membantu masyarakat melaporkan kondisi penerangan di lingkungannya. Laporan warga dipetakan sebagai titik rawan, lalu digunakan untuk memberikan rekomendasi rute yang lebih aman. Backend Golang mengelola data laporan dan perhitungan rute di atas basis data PostgreSQL.",
    features: [
      "Pelaporan kondisi area rawan gelap oleh masyarakat.",
      "Peta titik rawan berdasarkan laporan yang masuk.",
      "Rekomendasi rute yang lebih aman menuju tujuan.",
      "API Golang dengan basis data PostgreSQL untuk laporan dan rute.",
    ],
    tech: ["Golang", "Flutter", "PostgreSQL"],
    images: [
      { src: petengHome, alt: "Halaman beranda aplikasi Peteng" },
      { src: petengReport, alt: "Halaman pelaporan area rawan gelap pada Peteng" },
      { src: petengRoute, alt: "Halaman rekomendasi rute aman pada Peteng" },
    ],
    repoUrl: "https://github.com/kaha-ayj/peteng",
    repoLabel: "Repository Proyek",
  },
];

export type Experience = {
  year: string;
  role: string;
  company: string;
  text: string;
};

export const experiences: Experience[] = [
  {
    year: "Juni - Agustus",
    role: "Kasir & Server",
    company: "Kommu Space Cirebon",
    text: "Melayani pelanggan, mengelola pesanan, menangani transaksi pembayaran melalui sistem kasir, serta berkoordinasi dengan tim untuk mendukung kelancaran operasional dan menjaga kualitas pelayanan.",
  },
  {
    year: "Agustus - Sekarang 2026",
    role: "Kasir & Peracik Minuman",
    company: "Kedai Kita",
    text: "Bertanggung jawab dalam melayani pelanggan, mengoperasikan kasir dan menangani transaksi pembayaran, menyiapkan serta menyajikan minuman sesuai pesanan, dan menjaga kualitas pelayanan serta kebersihan area kerja.",
  },
];

export type Organization = {
  icon: string;
  title: string;
  role: string;
  period: string;
  image: string;
};

export const organizations: Organization[] = [
  {
    icon: "⌁",
    title: "Himpunan Mahasiswa Rekayasa Perangkat Lunak",
    role: "Sekretaris Divisi PSDM",
    period: "2025 - 2026",
    image: kahaHima,
  },
  {
    icon: "◇",
    title: "Persatuan Olahraga Politeknik Negeri Indramayu",
    role: "Sekretaris Divisi Basket",
    period: "2025 - 2026",
    image: kahaPopi,
  },
];

export type Achievement = {
  number: string;
  year: string;
  title: string;
  subtitle: string;
  images: ProjectImage[];
};

export const achievement: Achievement = {
  number: "01",
  year: "2025",
  title: "Honorable Mention 1 - Universitas Mercu Buana 2025",
  subtitle: "Robot Concept Design",
  images: [
    { src: robotConcept, alt: "Dokumentasi kompetisi Robot Concept Design" },
    { src: medaliRobot, alt: "Medali penghargaan Robot Concept Design" },
  ],
};

export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Membangun antarmuka yang responsif dan mudah digunakan.",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Menyusun logika aplikasi dan API untuk kebutuhan data.",
    skills: ["PHP", "Laravel", "Golang", "REST API"],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    description: "Mengembangkan aplikasi mobile lintas platform.",
    skills: ["Dart", "Flutter"],
  },
  {
    id: "database",
    title: "Database",
    description: "Merancang dan mengelola data aplikasi.",
    skills: ["MySQL", "PostgreSQL", "Supabase"],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Perangkat pendukung proses pengembangan.",
    skills: ["Git", "GitHub", "VS Code", "Figma", "Laragon", "Postman"],
  },
];

export const contact = {
  email: "khusnul.kh783@gmail.com",
  /**
   * Isi dengan URL profil GitHub, contoh: "https://github.com/username".
   * Selama kosong, tautan GitHub otomatis disembunyikan.
   */
  github: "https://github.com/kaha-ayj",
  note: "Silakan hubungi saya melalui email untuk diskusi, kolaborasi, atau pertanyaan seputar proyek.",
};
