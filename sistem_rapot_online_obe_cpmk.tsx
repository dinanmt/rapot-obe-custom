import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  GraduationCap, 
  FileSpreadsheet, 
  FileText, 
  Sliders, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle, 
  AlertCircle, 
  Download, 
  DollarSign, 
  Layers, 
  UserPlus, 
  Printer, 
  Palette, 
  Sparkles,
  Search,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';

// Data Awal untuk simulasi sistem agar langsung dapat digunakan dan terlihat fungsional
const INITIAL_CPMK = [
  { id: 'CPMK-1', code: 'CPMK 1', name: 'Menguasai konsep arsitektur aplikasi web modern dan state management', target: 75 },
  { id: 'CPMK-2', code: 'CPMK 2', name: 'Mampu merancang user interface yang responsif menggunakan CSS framework', target: 80 },
  { id: 'CPMK-3', code: 'CPMK 3', name: 'Mampu mengintegrasikan API eksternal dan mengelola basis data dinamis', target: 75 }
];

const INITIAL_ASSESSMENTS = [
  { id: 'A-1', name: 'Tugas Mandiri 1 (HTML/JS)', type: 'Tugas', weight: 15, mappedCpmk: 'CPMK-1' },
  { id: 'A-2', name: 'Kuis Teori Arsitektur Web', type: 'Kuis', weight: 10, mappedCpmk: 'CPMK-1' },
  { id: 'A-3', name: 'Proyek Tengah Semester (Slicing UI)', type: 'UTS', weight: 30, mappedCpmk: 'CPMK-2' },
  { id: 'A-4', name: 'Tugas Integrasi API', type: 'Tugas', weight: 15, mappedCpmk: 'CPMK-3' },
  { id: 'A-5', name: 'Proyek Akhir Aplikasi Fullstack', type: 'UAS', weight: 30, mappedCpmk: 'CPMK-3' }
];

const INITIAL_STUDENTS = [
  { id: 'S-1', nim: '230109101', name: 'Farhan Maulana', email: 'farhan@instansi.sch.id', status: 'Aktif' },
  { id: 'S-2', nim: '230109102', name: 'Siti Rahmawati', email: 'siti.rahma@instansi.sch.id', status: 'Aktif' },
  { id: 'S-3', nim: '230109103', name: 'Andi Wijaya', email: 'andi.wijaya@instansi.sch.id', status: 'Aktif' },
  { id: 'S-4', nim: '230109104', name: 'Aisyah Putri', email: 'aisyah@instansi.sch.id', status: 'Cuti' }
];

const INITIAL_GRADES = {
  'S-1': { 'A-1': 85, 'A-2': 78, 'A-3': 90, 'A-4': 82, 'A-5': 88 },
  'S-2': { 'A-1': 70, 'A-2': 65, 'A-3': 78, 'A-4': 72, 'A-5': 80 },
  'S-3': { 'A-1': 92, 'A-2': 88, 'A-3': 95, 'A-4': 90, 'A-5': 94 },
  'S-4': { 'A-1': 0, 'A-2': 0, 'A-3': 0, 'A-4': 0, 'A-5': 0 }
};

const INITIAL_SCALE = [
  { grade: 'A', min: 85, status: 'Lulus Sangat Memuaskan', color: 'text-emerald-600 bg-emerald-50' },
  { grade: 'B', min: 75, status: 'Lulus Memuaskan', color: 'text-blue-600 bg-blue-50' },
  { grade: 'C', min: 60, status: 'Lulus Cukup', color: 'text-amber-600 bg-amber-50' },
  { grade: 'D', min: 50, status: 'Perlu Remedial', color: 'text-orange-600 bg-orange-50' },
  { grade: 'E', min: 0, status: 'Tidak Lulus', color: 'text-red-600 bg-red-50' }
];

export default function App() {
  // Mode Navigasi Utama
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Data State
  const [cpmkList, setCpmkList] = useState(INITIAL_CPMK);
  const [assessments, setAssessments] = useState(INITIAL_ASSESSMENTS);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [grades, setGrades] = useState(INITIAL_GRADES);
  const [gradeScale, setGradeScale] = useState(INITIAL_SCALE);

  // Pencarian & Filter
  const [studentSearch, setStudentSearch] = useState('');
  const [selectedStudentReport, setSelectedStudentReport] = useState('S-1');

  // SaaS & Kustomisasi Komersial (Fitur jualan)
  const [brandSettings, setBrandSettings] = useState({
    schoolName: 'Universitas Nusa Bangsa',
    departmentName: 'S1 Teknik Informatika',
    academicYear: '2025/2026 Ganjil',
    courseName: 'Pemrograman Web Lanjut',
    courseCode: 'TIF-302',
    lecturerName: 'Dr. Eko Prasetyo, M.T.',
    logoUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=150&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    primaryColor: 'indigo', // indigo, emerald, blue, rose, slate
  });

  const [saasTier, setSaasTier] = useState('premium'); // demo, pro, premium (untuk simulasi nilai jual)

  // State untuk form Tambah/Edit
  const [newCpmk, setNewCpmk] = useState({ code: '', name: '', target: 75 });
  const [newAssessment, setNewAssessment] = useState({ name: '', type: 'Tugas', weight: 10, mappedCpmk: 'CPMK-1' });
  const [newStudent, setNewStudent] = useState({ nim: '', name: '', email: '', status: 'Aktif' });

  // Notifikasi Kustom (Ganti alert)
  const [notification, setNotification] = useState(null);

  const triggerNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Hitung Nilai Akhir Berdasarkan Bobot Asesmen
  const calculateFinalGrade = (studentId) => {
    const studentGrades = grades[studentId] || {};
    let totalScore = 0;
    let totalWeight = 0;

    assessments.forEach(ass => {
      const score = studentGrades[ass.id] !== undefined ? studentGrades[ass.id] : 0;
      totalScore += score * (ass.weight / 100);
      totalWeight += ass.weight;
    });

    // Sesuaikan jika bobot belum mencapai 100%
    if (totalWeight === 0) return 0;
    return Math.round((totalScore / (totalWeight / 100)) * 10) / 10;
  };

  // Konversi Nilai Angka ke Nilai Huruf
  const getLetterGrade = (score) => {
    for (let i = 0; i < gradeScale.length; i++) {
      if (score >= gradeScale[i].min) {
        return gradeScale[i];
      }
    }
    return gradeScale[gradeScale.length - 1];
  };

  // Hitung Pencapaian CPMK per Siswa
  const calculateCpmkAttainment = (studentId, cpmkId) => {
    const studentGrades = grades[studentId] || {};
    
    // Cari asesmen mana saja yang mengukur CPMK bersangkutan
    const relatedAssessments = assessments.filter(ass => ass.mappedCpmk === cpmkId);
    if (relatedAssessments.length === 0) return 0;

    let totalWeightRelated = 0;
    relatedAssessments.forEach(ass => totalWeightRelated += ass.weight);

    let attainedScore = 0;
    relatedAssessments.forEach(ass => {
      const score = studentGrades[ass.id] !== undefined ? studentGrades[ass.id] : 0;
      // Proporsi bobot relatif terhadap total bobot CPMK ini
      const relativeWeight = ass.weight / totalWeightRelated;
      attainedScore += score * relativeWeight;
    });

    return Math.round(attainedScore * 10) / 10;
  };

  // Ambil total bobot saat ini
  const totalAssessmentWeight = assessments.reduce((sum, item) => sum + item.weight, 0);

  const handleAddCpmk = (e) => {
    e.preventDefault();
    if (!newCpmk.code || !newCpmk.name) {
      triggerNotification('Mohon lengkapi kode dan deskripsi CPMK!', 'error');
      return;
    }
    const id = `CPMK-${Date.now()}`;
    setCpmkList([...cpmkList, { ...newCpmk, id: id }]);
    setNewCpmk({ code: '', name: '', target: 75 });
    triggerNotification('CPMK baru berhasil didefinisikan!');
  };

  const handleDeleteCpmk = (id) => {
    // Cek apakah dipakai oleh asesmen
    const isUsed = assessments.some(ass => ass.mappedCpmk === id);
    if (isUsed) {
      triggerNotification('Tidak bisa menghapus CPMK karena masih terikat ke komponen penilaian!', 'error');
      return;
    }
    setCpmkList(cpmkList.filter(c => c.id !== id));
    triggerNotification('CPMK berhasil dihapus.');
  };

  const handleAddAssessment = (e) => {
    e.preventDefault();
    if (!newAssessment.name || newAssessment.weight <= 0) {
      triggerNotification('Nama penilaian harus diisi dan bobot harus lebih dari 0!', 'error');
      return;
    }
    
    if (totalAssessmentWeight + Number(newAssessment.weight) > 100) {
      triggerNotification('Total bobot penilaian melebihi 100%! Atur ulang kembali.', 'error');
      return;
    }

    const id = `A-${Date.now()}`;
    setAssessments([...assessments, { ...newAssessment, id: id, weight: Number(newAssessment.weight) }]);
    setNewAssessment({ name: '', type: 'Tugas', weight: 10, mappedCpmk: cpmkList[0]?.id || '' });
    triggerNotification('Komponen Penilaian berhasil dipetakan!');
  };

  const handleDeleteAssessment = (id) => {
    setAssessments(assessments.filter(a => a.id !== id));
    // Hapus juga nilai siswa yang terkait dengan penilaian ini
    const updatedGrades = { ...grades };
    Object.keys(updatedGrades).forEach(studentId => {
      delete updatedGrades[studentId][id];
    });
    setGrades(updatedGrades);
    triggerNotification('Komponen Penilaian dihapus.');
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudent.nim || !newStudent.name) {
      triggerNotification('NIM dan Nama Siswa wajib diisi!', 'error');
      return;
    }
    const id = `S-${Date.now()}`;
    setStudents([...students, { ...newStudent, id }]);
    
    // Inisialisasi nilai kosong untuk siswa baru
    const initialStudentGrades = {};
    assessments.forEach(ass => {
      initialStudentGrades[ass.id] = 0;
    });
    setGrades({
      ...grades,
      [id]: initialStudentGrades
    });

    setNewStudent({ nim: '', name: '', email: '', status: 'Aktif' });
    triggerNotification('Siswa/Mahasiswa baru berhasil ditambahkan ke kelas!');
  };

  const handleGradeChange = (studentId, assessmentId, val) => {
    let numVal = Number(val);
    if (isNaN(numVal)) numVal = 0;
    if (numVal < 0) numVal = 0;
    if (numVal > 100) numVal = 100;

    setGrades({
      ...grades,
      [studentId]: {
        ...grades[studentId],
        [assessmentId]: numVal
      }
    });
  };

  const handleUpdateBrand = (field, val) => {
    setBrandSettings({
      ...brandSettings,
      [field]: val
    });
  };

  const colorThemes = {
    indigo: { primary: 'bg-indigo-600 hover:bg-indigo-700', text: 'text-indigo-600', border: 'border-indigo-600', lightBg: 'bg-indigo-50', gradient: 'from-indigo-600 to-violet-700' },
    emerald: { primary: 'bg-emerald-600 hover:bg-emerald-700', text: 'text-emerald-600', border: 'border-emerald-600', lightBg: 'bg-emerald-50', gradient: 'from-emerald-600 to-teal-700' },
    blue: { primary: 'bg-blue-600 hover:bg-blue-700', text: 'text-blue-600', border: 'border-blue-600', lightBg: 'bg-blue-50', gradient: 'from-blue-600 to-cyan-700' },
    rose: { primary: 'bg-rose-600 hover:bg-rose-700', text: 'text-rose-600', border: 'border-rose-600', lightBg: 'bg-rose-50', gradient: 'from-rose-600 to-pink-700' },
    slate: { primary: 'bg-slate-800 hover:bg-slate-900', text: 'text-slate-800', border: 'border-slate-800', lightBg: 'bg-slate-100', gradient: 'from-slate-700 to-slate-900' }
  };

  const activeTheme = colorThemes[brandSettings.primaryColor] || colorThemes.indigo;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased">
      
      {/* Toast Notification Custom */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-50 animate-bounce flex items-center gap-3 p-4 rounded-xl shadow-2xl bg-slate-900 text-white max-w-sm">
          {notification.type === 'success' ? (
            <CheckCircle className="text-emerald-400 w-6 h-6 flex-shrink-0" />
          ) : (
            <AlertCircle className="text-rose-400 w-6 h-6 flex-shrink-0" />
          )}
          <p className="text-sm font-medium">{notification.message}</p>
        </div>
      )}

      {}
      {/* Header Panel - Menunjukkan Info Institusi & Course (Customizable) */}
      <header className={`bg-gradient-to-r ${activeTheme.gradient} text-white px-6 py-4 shadow-md flex flex-wrap justify-between items-center`}>
        <div className="flex items-center gap-4">
          <img 
            src={brandSettings.logoUrl} 
            alt="Logo Sekolah" 
            className="w-12 h-12 rounded-xl object-cover bg-white p-1 border-2 border-white/20 shadow"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&auto=format&fit=crop&q=60";
            }}
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight">{brandSettings.schoolName}</h1>
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full uppercase font-semibold">
                {saasTier} tier
              </span>
            </div>
            <p className="text-xs text-slate-100/80">{brandSettings.departmentName} • TA {brandSettings.academicYear}</p>
          </div>
        </div>

        {/* Status Kursus yang aktif */}
        <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10 text-right hidden md:block">
          <span className="text-xs text-indigo-100 block">Mata Kuliah / Kelas Terpilih:</span>
          <span className="text-sm font-semibold">{brandSettings.courseCode} - {brandSettings.courseName}</span>
        </div>
      </header>

      <div className="flex flex-1 flex-col md:flex-row">
        
        {}
        {/* Sidebar Navigasi */}
        <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-4 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">Menu Penilaian</p>
              <nav className="space-y-1">
                <button 
                  onClick={() => setActiveTab('dashboard')} 
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'dashboard' ? `${activeTheme.lightBg} ${activeTheme.text}` : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <LayoutDashboard className="w-5 h-5" />
                  Dashboard OBE
                </button>

                <button 
                  onClick={() => setActiveTab('cpmk')} 
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'cpmk' ? `${activeTheme.lightBg} ${activeTheme.text}` : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <Layers className="w-5 h-5" />
                  Atur CPMK / OBE
                </button>

                <button 
                  onClick={() => setActiveTab('penilaian')} 
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'penilaian' ? `${activeTheme.lightBg} ${activeTheme.text}` : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <FileSpreadsheet className="w-5 h-5" />
                  Matriks Nilai (CPMK)
                </button>

                <button 
                  onClick={() => setActiveTab('rapot')} 
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'rapot' ? `${activeTheme.lightBg} ${activeTheme.text}` : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <FileText className="w-5 h-5" />
                  Cetak Rapot OBE
                </button>
              </nav>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">Kustomisasi Bisnis (SaaS)</p>
              <nav className="space-y-1">
                <button 
                  onClick={() => setActiveTab('white-label')} 
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'white-label' ? `${activeTheme.lightBg} ${activeTheme.text}` : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <Palette className="w-5 h-5" />
                  White-Label & Brand
                </button>
                <button 
                  onClick={() => setActiveTab('monetization')} 
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'monetization' ? `${activeTheme.lightBg} ${activeTheme.text}` : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <DollarSign className="w-5 h-5" />
                  Skema Monetisasi / Jual
                </button>
              </nav>
            </div>
          </div>

          {/* SaaS Footer Info */}
          <div className="mt-8 pt-4 border-t border-slate-100">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold text-slate-700">OBE Report v3.2</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-normal">Ubah sistem penilaian tradisional menjadi digital dalam 5 menit. Siap di-jual kembali!</p>
            </div>
          </div>
        </aside>

        {}
        {/* Area Utama Konten */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Ringkasan Capaian Kelas</h2>
                  <p className="text-sm text-slate-500">Statistik dan analisis OBE secara real-time untuk kelas aktif.</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs bg-slate-200 text-slate-700 px-3 py-1.5 rounded-full font-medium">
                    Bobot Penilaian Asesmen: <strong className={totalAssessmentWeight === 100 ? "text-emerald-600" : "text-amber-600"}>{totalAssessmentWeight}% / 100%</strong>
                  </span>
                </div>
              </div>

              {/* Grid Kartu Info Utama */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Total Mahasiswa</p>
                    <p className="text-2xl font-bold text-slate-800">{students.length} Siswa</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">CPMK yang Ditetapkan</p>
                    <p className="text-2xl font-bold text-slate-800">{cpmkList.length} Kompetensi</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                    <FileSpreadsheet className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Komponen Evaluasi</p>
                    <p className="text-2xl font-bold text-slate-800">{assessments.length} Asesmen</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Rata-rata Nilai Kelas</p>
                    <p className="text-2xl font-bold text-slate-800">
                      {(students.reduce((acc, curr) => acc + calculateFinalGrade(curr.id), 0) / (students.length || 1)).toFixed(1)} / 100
                    </p>
                  </div>
                </div>
              </div>

              {/* Visualisasi Pencapaian Rata-rata CPMK Kelas */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Visual Attainment CPMK */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Profil Ketercapaian CPMK Kelas (OBE)</h3>
                  <p className="text-xs text-slate-400 mb-6">Membandingkan pencapaian nilai riil rata-rata kelas terhadap batas target kelulusan.</p>
                  
                  <div className="space-y-6">
                    {cpmkList.map(cpmk => {
                      // Hitung rata-rata pencapaian kelas untuk CPMK ini
                      const totalCpmkScore = students.reduce((sum, stu) => sum + calculateCpmkAttainment(stu.id, cpmk.id), 0);
                      const avgCpmk = Math.round((totalCpmkScore / students.length) * 10) / 10;
                      const isPassing = avgCpmk >= cpmk.target;

                      return (
                        <div key={cpmk.id} className="space-y-2">
                          <div className="flex justify-between items-end text-sm">
                            <div className="max-w-[70%]">
                              <span className="font-semibold text-slate-800">{cpmk.code}</span>
                              <span className="text-xs text-slate-500 block truncate">{cpmk.name}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-slate-400 text-xs">Target: {cpmk.target}% | </span>
                              <span className={`font-bold ${isPassing ? 'text-emerald-600' : 'text-rose-600'}`}>Rata-rata: {avgCpmk}%</span>
                            </div>
                          </div>

                          {/* Progress Bar Ganda (Target vs Rata-rata) */}
                          <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden">
                            {/* Garis target kelulusan */}
                            <div 
                              className="absolute top-0 bottom-0 border-r-2 border-slate-400 border-dashed z-10"
                              style={{ left: `${cpmk.target}%` }}
                              title={`Target Kelulusan ${cpmk.target}%`}
                            />
                            {/* Bar Nilai */}
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${isPassing ? 'bg-emerald-500' : 'bg-amber-500'}`}
                              style={{ width: `${avgCpmk}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sekilas Distribusi Predikat Nilai */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Sebaran Nilai Huruf</h3>
                  <p className="text-xs text-slate-400 mb-6">Distribusi evaluasi akhir mahasiswa saat ini.</p>
                  
                  <div className="space-y-4">
                    {gradeScale.map(scale => {
                      // Hitung berapa banyak yang mendapat predikat ini
                      const count = students.filter(stu => {
                        const score = calculateFinalGrade(stu.id);
                        return getLetterGrade(score).grade === scale.grade;
                      }).length;

                      const percentage = Math.round((count / (students.length || 1)) * 100);

                      return (
                        <div key={scale.grade} className="flex items-center gap-4 text-sm">
                          <span className={`w-8 h-8 flex items-center justify-center font-bold rounded-lg ${scale.color}`}>
                            {scale.grade}
                          </span>
                          <div className="flex-1">
                            <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>{scale.status}</span>
                              <span>{count} Siswa ({percentage}%)</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full">
                              <div className="h-2 bg-indigo-600 rounded-full" style={{ width: `${percentage}%` }}></div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Quick View Nilai Siswa */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="text-lg font-bold text-slate-800">Daftar Siswa & Ringkasan Nilai Akhir</h3>
                  <button onClick={() => setActiveTab('penilaian')} className={`${activeTheme.text} text-sm font-semibold flex items-center gap-1 hover:underline`}>
                    Input Detail Nilai <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                        <th className="py-4 px-6">NIM / ID</th>
                        <th className="py-4 px-6">Nama Mahasiswa</th>
                        <th className="py-4 px-6">Nilai Akhir (Angka)</th>
                        <th className="py-4 px-6">Predikat / Status</th>
                        <th className="py-4 px-6 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
                      {students.map(stu => {
                        const finalScore = calculateFinalGrade(stu.id);
                        const scale = getLetterGrade(finalScore);
                        return (
                          <tr key={stu.id} className="hover:bg-slate-50/80 transition-all">
                            <td className="py-4 px-6 font-semibold">{stu.nim}</td>
                            <td className="py-4 px-6">
                              <div className="font-semibold text-slate-800">{stu.name}</div>
                              <div className="text-xs text-slate-400">{stu.email}</div>
                            </td>
                            <td className="py-4 px-6">
                              <span className="text-lg font-bold text-indigo-600">{finalScore}</span> <span className="text-xs text-slate-400">/ 100</span>
                            </td>
                            <td className="py-4 px-6">
                              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${scale.color}`}>
                                {scale.grade} - {scale.status}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-center">
                              <button 
                                onClick={() => {
                                  setSelectedStudentReport(stu.id);
                                  setActiveTab('rapot');
                                }}
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-1.5 px-3.5 rounded-xl text-xs transition"
                              >
                                Lihat Rapot
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {}
          {/* TAB 2: ATUR OBE & CPMK */}
          {activeTab === 'cpmk' && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Manajemen Kurikulum Berbasis OBE</h2>
                <p className="text-sm text-slate-500">
                  Tentukan Capaian Pembelajaran (CPMK) untuk mata kuliah ini dan petakan instrumen penilaian agar sesuai standar Outcome-Based Education.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Tambah CPMK Baru */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit space-y-4">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Plus className="w-5 h-5 text-indigo-600" />
                    Tambah CPMK Baru
                  </h3>
                  <p className="text-xs text-slate-400">Pastikan kode CPMK unik (contoh: CPMK 1, CPMK 2) untuk memudahkan pelaporan visual.</p>
                  
                  <form onSubmit={handleAddCpmk} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Kode CPMK</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Misal: CPMK 1" 
                        value={newCpmk.code}
                        onChange={(e) => setNewCpmk({ ...newCpmk, code: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Target Batas Minimum Kelulusan (%)</label>
                      <input 
                        type="number" 
                        required 
                        min="0" 
                        max="100"
                        value={newCpmk.target}
                        onChange={(e) => setNewCpmk({ ...newCpmk, target: Number(e.target.value) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Deskripsi Kompetensi</label>
                      <textarea 
                        required 
                        rows="3"
                        placeholder="Misal: Mahasiswa mampu menggunakan React Hooks untuk mengontrol state global..." 
                        value={newCpmk.name}
                        onChange={(e) => setNewCpmk({ ...newCpmk, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      className={`w-full py-2.5 px-4 text-white text-sm font-semibold rounded-xl ${activeTheme.primary} transition flex justify-center items-center gap-2`}
                    >
                      <CheckCircle className="w-4 h-4" /> Simpan CPMK
                    </button>
                  </form>
                </div>

                {/* Daftar CPMK Terdefinisi */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2 space-y-4">
                  <h3 className="text-lg font-bold text-slate-800">Daftar CPMK Terdefinisi ({cpmkList.length})</h3>
                  
                  {cpmkList.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed">
                      <p className="text-slate-400 text-sm">Belum ada CPMK yang didefinisikan untuk mata kuliah ini.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {cpmkList.map(item => {
                        const relatedAssCount = assessments.filter(ass => ass.mappedCpmk === item.id).length;
                        return (
                          <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex justify-between items-start gap-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="bg-indigo-100 text-indigo-700 font-bold text-xs px-2.5 py-0.5 rounded-full">
                                  {item.code}
                                </span>
                                <span className="text-xs text-slate-400 font-medium">Batas Target Lulus: {item.target}%</span>
                              </div>
                              <p className="text-sm font-medium text-slate-800">{item.name}</p>
                              <span className="inline-block text-xs text-slate-400">
                                Digunakan pada: <strong className="text-slate-700">{relatedAssCount} Komponen Asesmen</strong>
                              </span>
                            </div>
                            <button 
                              onClick={() => handleDeleteCpmk(item.id)}
                              className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition"
                              title="Hapus CPMK"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* PEMETAAN INSTRUMEN PENILAIAN */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Pemetaan Instrumen Penilaian (Asesmen) ke CPMK</h3>
                  <p className="text-xs text-slate-400">Setiap tugas, kuis, UTS, atau UAS dipetakan ke satu CPMK tertentu dengan bobot spesifik. Total bobot kelas wajib mencapai 100%.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Form Tambah Penilaian */}
                  <form onSubmit={handleAddAssessment} className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200/60 h-fit">
                    <h4 className="text-sm font-bold text-slate-700">Hubungkan Komponen Asesmen Baru</h4>
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nama Asesmen</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Contoh: UTS / Kuis 1" 
                        value={newAssessment.name}
                        onChange={(e) => setNewAssessment({ ...newAssessment, name: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tipe</label>
                        <select 
                          value={newAssessment.type}
                          onChange={(e) => setNewAssessment({ ...newAssessment, type: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option>Tugas</option>
                          <option>Kuis</option>
                          <option>UTS</option>
                          <option>UAS</option>
                          <option>Praktikum</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Bobot (%)</label>
                        <input 
                          type="number" 
                          required 
                          min="1" 
                          max="100"
                          value={newAssessment.weight}
                          onChange={(e) => setNewAssessment({ ...newAssessment, weight: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Petakan ke CPMK</label>
                      <select 
                        value={newAssessment.mappedCpmk}
                        onChange={(e) => setNewAssessment({ ...newAssessment, mappedCpmk: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {cpmkList.map(c => (
                          <option key={c.id} value={c.id}>{c.code} - {c.name.substring(0, 45)}...</option>
                        ))}
                      </select>
                    </div>

                    <button 
                      type="submit" 
                      className={`w-full py-2 px-4 text-white text-sm font-semibold rounded-xl ${activeTheme.primary} transition`}
                    >
                      Tambahkan Asesmen
                    </button>
                  </form>

                  {/* Tabel Pemetaan Asesmen Saat Ini */}
                  <div className="lg:col-span-2 overflow-x-auto border rounded-2xl">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                          <th className="py-3 px-4">Nama Evaluasi</th>
                          <th className="py-3 px-4">Tipe</th>
                          <th className="py-3 px-4 text-center">Bobot</th>
                          <th className="py-3 px-4">CPMK Pemetaan</th>
                          <th className="py-3 px-4 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
                        {assessments.map(item => {
                          const targetCpmk = cpmkList.find(c => c.id === item.mappedCpmk);
                          return (
                            <tr key={item.id} className="hover:bg-slate-50/50">
                              <td className="py-3.5 px-4 font-semibold text-slate-800">{item.name}</td>
                              <td className="py-3.5 px-4">
                                <span className="bg-slate-100 text-slate-700 text-[11px] px-2 py-0.5 rounded font-bold uppercase">
                                  {item.type}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-center font-bold text-indigo-600">{item.weight}%</td>
                              <td className="py-3.5 px-4">
                                {targetCpmk ? (
                                  <span className="text-xs bg-indigo-50 text-indigo-700 font-bold px-2 py-1 rounded">
                                    {targetCpmk.code}
                                  </span>
                                ) : (
                                  <span className="text-xs text-rose-500 font-bold">Unmapped!</span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                <button 
                                  onClick={() => handleDeleteAssessment(item.id)}
                                  className="text-slate-400 hover:text-rose-500 p-1 rounded-lg"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr className="bg-slate-50 font-bold">
                          <td colSpan="2" className="py-3.5 px-4 text-slate-600">Total Akumulasi Bobot:</td>
                          <td className={`py-3.5 px-4 text-center ${totalAssessmentWeight === 100 ? 'text-emerald-600' : 'text-amber-500'}`}>
                            {totalAssessmentWeight}%
                          </td>
                          <td colSpan="2" className="py-3.5 px-4 text-xs text-slate-400">
                            {totalAssessmentWeight === 100 ? '✅ Sempurna (100%)' : '❌ Harap sesuaikan bobot agar mencapai tepat 100%'}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {}
          {/* TAB 3: INPUT NILAI MATRIKS */}
          {activeTab === 'penilaian' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Matriks Evaluasi Nilai CPMK</h2>
                  <p className="text-sm text-slate-500">Isi secara langsung nilai siswa pada tiap komponen penugasan. Sistem menghitung ketercapaian CPMK secara real-time.</p>
                </div>
                
                {/* Cari Siswa */}
                <div className="relative w-full md:w-80">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-4 h-4" />
                  </span>
                  <input 
                    type="text" 
                    placeholder="Cari nama mahasiswa..." 
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Matriks Form */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-100 flex flex-wrap gap-4 justify-between items-center text-xs text-slate-500">
                  <span>Petunjuk: Input angka rentang <strong>0 - 100</strong>. Perubahan nilai langsung tersimpan di memori.</span>
                  <div className="flex gap-2">
                    {cpmkList.map(c => (
                      <span key={c.id} className="bg-indigo-100/60 text-indigo-700 px-2 py-0.5 rounded font-bold">
                        {c.code}: Bobot Asesmen
                      </span>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-wider">
                        <th className="py-4 px-6 min-w-[220px]">Mahasiswa</th>
                        {assessments.map(ass => {
                          const cpmk = cpmkList.find(c => c.id === ass.mappedCpmk);
                          return (
                            <th key={ass.id} className="py-4 px-4 min-w-[140px] text-center border-l border-slate-200/60">
                              <div className="font-bold text-slate-800">{ass.name}</div>
                              <div className="text-[10px] text-indigo-600 font-semibold">{ass.weight}% bobot • {cpmk?.code || 'N/A'}</div>
                            </th>
                          );
                        })}
                        <th className="py-4 px-6 text-center border-l-2 border-slate-300 bg-slate-100/50 min-w-[100px]">Nilai Akhir</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
                      {students
                        .filter(s => s.name.toLowerCase().includes(studentSearch.toLowerCase()) || s.nim.includes(studentSearch))
                        .map(stu => {
                          const finalScore = calculateFinalGrade(stu.id);
                          return (
                            <tr key={stu.id} className="hover:bg-slate-50/50">
                              <td className="py-4 px-6">
                                <div className="font-bold text-slate-800">{stu.name}</div>
                                <div className="text-xs text-slate-400">{stu.nim}</div>
                              </td>

                              {assessments.map(ass => {
                                const currentVal = grades[stu.id]?.[ass.id] !== undefined ? grades[stu.id][ass.id] : '';
                                return (
                                  <td key={ass.id} className="py-3 px-3 text-center border-l border-slate-100">
                                    <input 
                                      type="number" 
                                      min="0" 
                                      max="100"
                                      value={currentVal}
                                      onChange={(e) => handleGradeChange(stu.id, ass.id, e.target.value)}
                                      className="w-16 mx-auto text-center font-semibold bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200 rounded-lg p-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 text-sm"
                                    />
                                  </td>
                                );
                              })}

                              <td className="py-4 px-6 text-center border-l-2 border-slate-200 bg-indigo-50/35 font-bold text-indigo-700">
                                {finalScore}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Tambah Mahasiswa Cepat */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-indigo-600" />
                  Tambah Mahasiswa ke Kelas
                </h3>
                
                <form onSubmit={handleAddStudent} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <input 
                      type="text" 
                      required 
                      placeholder="NIM (Nomor Induk)" 
                      value={newStudent.nim}
                      onChange={(e) => setNewStudent({ ...newStudent, nim: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" 
                      required 
                      placeholder="Nama Lengkap" 
                      value={newStudent.name}
                      onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Email Mahasiswa" 
                      value={newStudent.email}
                      onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className={`w-full py-2 px-4 text-white text-sm font-semibold rounded-xl ${activeTheme.primary} transition`}
                  >
                    Daftarkan Siswa
                  </button>
                </form>
              </div>
            </div>
          )}

          {}
          {/* TAB 4: GENERATOR RAPOT OBE */}
          {activeTab === 'rapot' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Cetak & Preview Rapot Online OBE</h2>
                  <p className="text-sm text-slate-500">Pilih siswa untuk memvisualisasikan capaian hasil belajar berbasis CPMK/OBE.</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <label className="text-sm font-semibold text-slate-600 whitespace-nowrap">Pilih Mahasiswa:</label>
                  <select 
                    value={selectedStudentReport}
                    onChange={(e) => setSelectedStudentReport(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  >
                    {students.map(s => (
                      <option key={s.id} value={s.id}>{s.nim} - {s.name}</option>
                    ))}
                  </select>

                  <button 
                    onClick={() => window.print()}
                    className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 shadow"
                  >
                    <Printer className="w-4 h-4" /> Cetak Rapot
                  </button>
                </div>
              </div>

              {/* AREA PRINT RAPOT */}
              <div id="print-area" className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 max-w-4xl mx-auto space-y-8 text-slate-800">
                
                {/* Header Rapot Resmi */}
                <div className="border-b-4 border-slate-800 pb-6 flex justify-between items-start">
                  <div className="space-y-2">
                    <img 
                      src={brandSettings.logoUrl} 
                      alt="Logo Institusi" 
                      className="w-16 h-16 rounded-xl object-cover bg-white border shadow p-1"
                      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&auto=format&fit=crop&q=60" }}
                    />
                    <div>
                      <h3 className="text-2xl font-black uppercase text-slate-900 tracking-tight">{brandSettings.schoolName}</h3>
                      <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">{brandSettings.departmentName}</p>
                    </div>
                  </div>
                  <div className="text-right text-xs space-y-1 text-slate-500">
                    <p className="font-bold text-slate-800">LAPORAN CAPAIAN PEMBELAJARAN (RAPOT OBE)</p>
                    <p>Tahun Akademik: {brandSettings.academicYear}</p>
                    <p>Status Dokumen: <span className="text-emerald-600 font-bold">Terverifikasi Digital</span></p>
                  </div>
                </div>

                {/* Profil Mahasiswa & Mata Kuliah */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm bg-slate-50 p-5 rounded-2xl border">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400">Identitas Siswa / Mahasiswa:</p>
                    <p className="font-bold text-slate-800 text-lg">
                      {students.find(s => s.id === selectedStudentReport)?.name || 'N/A'}
                    </p>
                    <p className="text-slate-600">NIM/ID: <strong className="text-slate-800">{students.find(s => s.id === selectedStudentReport)?.nim || 'N/A'}</strong></p>
                    <p className="text-slate-600">Email: {students.find(s => s.id === selectedStudentReport)?.email || 'N/A'}</p>
                  </div>
                  <div className="space-y-1 md:text-right">
                    <p className="text-xs text-slate-400">Informasi Pembelajaran:</p>
                    <p className="font-bold text-slate-800 text-lg">{brandSettings.courseName}</p>
                    <p className="text-slate-600">Kode Mata Kuliah: <strong className="text-slate-800">{brandSettings.courseCode}</strong></p>
                    <p className="text-slate-600">Dosen Pengampu: {brandSettings.lecturerName}</p>
                  </div>
                </div>

                {/* Ringkasan Nilai Akhir */}
                <div className="flex flex-col sm:flex-row justify-between items-center bg-indigo-50 border border-indigo-200/50 p-6 rounded-2xl gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-indigo-900">Evaluasi Nilai Akhir Konvensional</h4>
                    <p className="text-xs text-slate-500 mt-1">Akumulasi bobot instrumen penilaian tugas, kuis, UTS & UAS.</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <span className="text-xs text-slate-400 block font-semibold">SKOR ANGKA</span>
                      <span className="text-3xl font-black text-indigo-700">{calculateFinalGrade(selectedStudentReport)}</span>
                    </div>
                    <div className="h-10 w-px bg-indigo-200"></div>
                    <div className="text-center">
                      <span className="text-xs text-slate-400 block font-semibold">PREDIKAT</span>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${getLetterGrade(calculateFinalGrade(selectedStudentReport)).color}`}>
                        {getLetterGrade(calculateFinalGrade(selectedStudentReport)).grade}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Analisis Pencapaian CPMK (Kunci OBE) */}
                <div className="space-y-4">
                  <div className="border-b pb-2">
                    <h4 className="text-lg font-bold text-slate-800">Detail Capaian Pembelajaran Mata Kuliah (CPMK)</h4>
                    <p className="text-xs text-slate-400">Analisis penguasaan kompetensi riil berdasarkan standar OBE.</p>
                  </div>

                  <div className="space-y-4">
                    {cpmkList.map(cpmk => {
                      const studentScore = calculateCpmkAttainment(selectedStudentReport, cpmk.id);
                      const isTargetMet = studentScore >= cpmk.target;

                      return (
                        <div key={cpmk.id} className="p-4 bg-white border rounded-xl shadow-sm hover:shadow transition space-y-3">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="bg-slate-100 text-slate-800 font-extrabold text-xs px-2.5 py-0.5 rounded-full">
                                  {cpmk.code}
                                </span>
                                <span className="text-xs text-slate-500">Target kelulusan kompetensi: {cpmk.target}%</span>
                              </div>
                              <p className="text-sm font-semibold text-slate-800 mt-1">{cpmk.name}</p>
                            </div>
                            <div className="text-right flex items-center gap-3">
                              <div>
                                <span className="text-[10px] text-slate-400 block font-bold">CAPAIAN SISWA</span>
                                <span className={`text-lg font-black ${isTargetMet ? 'text-emerald-600' : 'text-rose-600'}`}>{studentScore}%</span>
                              </div>
                              <div className={`p-1 rounded-full ${isTargetMet ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                {isTargetMet ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                              </div>
                            </div>
                          </div>

                          {/* Progress bar visual */}
                          <div className="relative h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="absolute top-0 bottom-0 border-r-2 border-slate-400 border-dashed z-10" 
                              style={{ left: `${cpmk.target}%` }}
                            />
                            <div 
                              className={`h-full transition-all duration-300 ${isTargetMet ? 'bg-emerald-500' : 'bg-rose-500'}`}
                              style={{ width: `${studentScore}%` }}
                            />
                          </div>
                          
                          <div className="flex justify-between text-[11px]">
                            <span className="text-slate-400">Keterangan:</span>
                            <span className={`font-bold ${isTargetMet ? 'text-emerald-700' : 'text-rose-700'}`}>
                              {isTargetMet ? '✓ Kompetensi Tercapai' : '✗ Kompetensi Belum Tercapai (Perlu Remedial / Bimbingan)'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Tanda Tangan */}
                <div className="pt-8 flex justify-between items-end text-sm text-slate-600">
                  <div>
                    <p className="text-xs text-slate-400 mb-6">Sistem Rapot Digital OBE</p>
                    <p className="font-bold text-slate-800">Sistem Penilaian Otomatis</p>
                    <p className="text-xs">Di-generate tanggal: {new Date().toLocaleDateString('id-ID')}</p>
                  </div>
                  <div className="text-right">
                    <p className="mb-14">Dosen Pengampu Mata Kuliah,</p>
                    <p className="font-bold text-slate-800 underline">{brandSettings.lecturerName}</p>
                    <p className="text-xs">NIDN. 0401098802</p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {}
          {/* TAB 5: WHITE-LABEL SETTINGS */}
          {activeTab === 'white-label' && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Pengaturan White-Label & Branding</h2>
                <p className="text-sm text-slate-500">
                  Ubah identitas aplikasi ini agar sesuai dengan brand sekolah, kampus, atau nama software buatan Anda sendiri sebelum dijual ke klien.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Panel Konfigurasi Identitas */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2 space-y-6">
                  <h3 className="text-lg font-bold text-slate-800">Kustomisasi Konten & Label</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nama Institusi/Sekolah</label>
                      <input 
                        type="text" 
                        value={brandSettings.schoolName}
                        onChange={(e) => handleUpdateBrand('schoolName', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nama Program Studi/Jurusan</label>
                      <input 
                        type="text" 
                        value={brandSettings.departmentName}
                        onChange={(e) => handleUpdateBrand('departmentName', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nama Mata Kuliah / Kelas</label>
                      <input 
                        type="text" 
                        value={brandSettings.courseName}
                        onChange={(e) => handleUpdateBrand('courseName', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Kode Kelas / Kode MK</label>
                      <input 
                        type="text" 
                        value={brandSettings.courseCode}
                        onChange={(e) => handleUpdateBrand('courseCode', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Dosen Pengampu / Guru</label>
                      <input 
                        type="text" 
                        value={brandSettings.lecturerName}
                        onChange={(e) => handleUpdateBrand('lecturerName', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tahun Akademik</label>
                      <input 
                        type="text" 
                        value={brandSettings.academicYear}
                        onChange={(e) => handleUpdateBrand('academicYear', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">URL Link Logo Sekolah/Kampus</label>
                      <input 
                        type="text" 
                        value={brandSettings.logoUrl}
                        onChange={(e) => handleUpdateBrand('logoUrl', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-600"
                      />
                    </div>
                  </div>

                  {/* Kustomisasi Tema Warna */}
                  <div className="space-y-3 pt-4 border-t">
                    <label className="block text-xs font-bold text-slate-500 uppercase">Tema Warna Utama Aplikasi (Instant UI Refresher)</label>
                    <div className="flex flex-wrap gap-3">
                      {Object.keys(colorThemes).map(themeName => (
                        <button
                          key={themeName}
                          onClick={() => handleUpdateBrand('primaryColor', themeName)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border-2 transition-all flex items-center gap-2 ${brandSettings.primaryColor === themeName ? `border-slate-800 bg-slate-800 text-white` : `border-slate-200 bg-white text-slate-700`}`}
                        >
                          <span className={`w-3.5 h-3.5 rounded-full ${colorThemes[themeName].primary.split(' ')[0]}`}></span>
                          {themeName}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Kustomisasi Rentang Predikat Nilai */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                  <h3 className="text-lg font-bold text-slate-800">Skema Predikat Penilaian</h3>
                  <p className="text-xs text-slate-400">Tentukan batas minimum nilai angka untuk tiap predikat kelulusan rapot.</p>
                  
                  <div className="space-y-3">
                    {gradeScale.map((scale, index) => (
                      <div key={scale.grade} className="flex items-center gap-3">
                        <span className={`w-8 h-8 flex items-center justify-center font-bold rounded-lg ${scale.color}`}>
                          {scale.grade}
                        </span>
                        <div className="flex-1">
                          <input 
                            type="number" 
                            min="0" 
                            max="100"
                            value={scale.min}
                            onChange={(e) => {
                              const updatedScale = [...gradeScale];
                              updatedScale[index].min = Number(e.target.value);
                              setGradeScale(updatedScale);
                            }}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-center font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-500">{scale.status}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-amber-600 font-medium">Batas minimal grade akan langsung disesuaikan ke perhitungan seluruh siswa secara instan.</p>
                </div>

              </div>
            </div>
          )}

          {}
          {/* TAB 6: SKEMA JUAL / MONETISASI */}
          {activeTab === 'monetization' && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Panduan Komersialisasi & Monetisasi Sistem</h2>
                <p className="text-sm text-slate-500">
                  Gunakan simulasi ini untuk mempresentasikan software penilaian OBE & CPMK kepada sekolah-sekolah dengan potensi keuntungan berulang (SaaS).
                </p>
              </div>

              {/* Strategi Jualan */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Paket 1 */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:border-slate-300 transition-all">
                  <div className="space-y-4">
                    <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2.5 py-1 rounded-full uppercase">SaaS Paket Basic</span>
                    <h3 className="text-xl font-bold text-slate-800">Satu Sekolah Mandiri</h3>
                    <p className="text-xs text-slate-400">Cocok untuk sekolah swasta menengah atau akademi kursus yang membutuhkan digitalisasi cepat.</p>
                    
                    <div className="py-2 border-y text-center">
                      <span className="text-2xl font-black text-slate-800">Rp 1.500.000</span>
                      <span className="text-xs text-slate-400"> / semester</span>
                    </div>

                    <ul className="text-xs space-y-2 text-slate-600">
                      <li className="flex items-center gap-2">✓ Domain khusus sekolah</li>
                      <li className="flex items-center gap-2">✓ Maksimal 30 Guru & 1000 Murid</li>
                      <li className="flex items-center gap-2">✓ Ekspor Rapot OBE Standar</li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => { setSaasTier('demo'); triggerNotification('Simulasi beralih ke Tier Demo.'); }}
                    className="mt-6 w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition"
                  >
                    Simulasikan Paket Ini
                  </button>
                </div>

                {/* Paket 2 (Recommended) */}
                <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-indigo-600 flex flex-col justify-between relative hover:shadow-lg transition-all">
                  <div className="absolute top-0 right-6 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                    Paling Laku
                  </div>
                  <div className="space-y-4">
                    <span className="text-[10px] bg-indigo-100 text-indigo-700 font-bold px-2.5 py-1 rounded-full uppercase">SaaS Paket Pro</span>
                    <h3 className="text-xl font-bold text-slate-800">Multi-Prodi Kampus</h3>
                    <p className="text-xs text-slate-400">Sangat cocok untuk Fakultas Universitas yang membutuhkan sinkronisasi CPL & CPMK akreditasi.</p>
                    
                    <div className="py-2 border-y text-center">
                      <span className="text-2xl font-black text-slate-800">Rp 4.500.000</span>
                      <span className="text-xs text-slate-400"> / semester</span>
                    </div>

                    <ul className="text-xs space-y-2 text-slate-600">
                      <li className="flex items-center gap-2">✓ Domain Kampus Custom (e.g. obe.kampus.ac.id)</li>
                      <li className="flex items-center gap-2">✓ Unlimited Dosen & Mahasiswa</li>
                      <li className="flex items-center gap-2">✓ White-Labeling Premium (Sembunyikan Brand Anda)</li>
                      <li className="flex items-center gap-2">✓ Backup Cloud Real-time</li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => { setSaasTier('pro'); triggerNotification('Simulasi beralih ke Tier Pro.'); }}
                    className="mt-6 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition shadow"
                  >
                    Simulasikan Paket Ini
                  </button>
                </div>

                {/* Paket 3 */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:border-slate-300 transition-all">
                  <div className="space-y-4">
                    <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2.5 py-1 rounded-full uppercase">Enterprise / Custom</span>
                    <h3 className="text-xl font-bold text-slate-800">Sistem Server Mandiri</h3>
                    <p className="text-xs text-slate-400">Dijual lepas dengan lisensi tahunan atau seumur hidup untuk dinas pendidikan atau yayasan besar.</p>
                    
                    <div className="py-2 border-y text-center">
                      <span className="text-2xl font-black text-slate-800">Rp 25.000.000</span>
                      <span className="text-xs text-slate-400"> / instalasi</span>
                    </div>

                    <ul className="text-xs space-y-2 text-slate-600">
                      <li className="flex items-center gap-2">✓ Source Code Terenkripsi (Self-Hosted)</li>
                      <li className="flex items-center gap-2">✓ Kustomisasi Grafik Radar OBE & Integrasi API Sisfo Kampus</li>
                      <li className="flex items-center gap-2">✓ Support & Garansi Bug 1 Tahun penuh</li>
                    </ul>
                  </div>
                  <button 
                    onClick={() => { setSaasTier('premium'); triggerNotification('Simulasi beralih ke Tier Premium.'); }}
                    className="mt-6 w-full py-2 bg-slate-800 hover:bg-slate-950 text-white text-xs font-bold rounded-xl transition"
                  >
                    Simulasikan Paket Ini
                  </button>
                </div>

              </div>

              {/* Info Tambahan Mengapa Aplikasi Ini Memiliki Nilai Jual Tinggi */}
              <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl space-y-4 shadow-xl">
                <h3 className="text-lg font-bold flex items-center gap-2 text-amber-400">
                  <TrendingUp className="w-6 h-6" />
                  Mengapa Sistem Penilaian OBE/CPMK Sangat Diminati Kampus Sekarang?
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-300">
                  <div className="space-y-1">
                    <h4 className="font-bold text-white">1. Kebutuhan Akreditasi LAMSAMA/BAN-PT</h4>
                    <p className="text-xs">
                      Saat ini seluruh program studi diwajibkan melakukan asesmen berbasis capaian (Outcome-Based Education). Aplikasi ini memotong waktu kerja dosen hingga 90% dibanding menggunakan Excel manual.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-white">2. Grafik Rapot yang Transparan</h4>
                    <p className="text-xs">
                      Siswa dan orang tua dapat melihat sub-kompetensi apa saja yang kurang tercapai (e.g. Mengapa nilai akhirnya C? Ternyata di CPMK 3 yang bobotnya besar, siswa hanya dapat nilai 40).
                    </p>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-white">3. Skema Langganan Murah & Menguntungkan</h4>
                    <p className="text-xs">
                      Dengan menawarkan harga Rp 1.5M s/d 4.5M per semester, biaya ini sangat kecil bagi anggaran sekolah/universitas, namun menjadi pendapatan berulang yang sangat besar untuk Anda sebagai pengembang.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Footer Hak Cipta */}
      <footer className="bg-white border-t border-slate-200 text-slate-400 py-4 text-center text-xs">
        <p>© 2026 {brandSettings.schoolName} Penilaian Rapot OBE. Dibuat & Dikembangkan dengan Konsep Komersial SaaS.</p>
      </footer>

      {/* CSS Khusus untuk Print Media Rapot */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none;
            box-shadow: none;
            padding: 0;
            margin: 0;
          }
          aside, header, footer, button, select, label {
            display: none !important;
          }
        }
      `}</style>

    </div>
  );
}