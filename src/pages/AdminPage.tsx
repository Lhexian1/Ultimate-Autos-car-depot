import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Download,
  Edit3,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  Search,
  Settings,
  ShieldAlert,
  Trash2,
  Upload,
  Car,
} from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import {
  filterVehicles,
  formatMileage,
  formatNaira,
  parseCsvLine,
  vehiclesToCsv,
} from '../utils/inventory';
import { validateVehicleForm, type ValidationErrors, type VehicleFormValues } from '../utils/validation';
import type {
  Enquiry,
  EnquiryStatus,
  FAQItem,
  ReviewExcerpt,
  Vehicle,
  VehicleBodyType,
  VehicleCondition,
  VehicleFuelType,
  VehicleStatus,
  VehicleTransmission,
} from '../types/dealership';
import { VehicleImage } from '../components/VehicleImage';
import { SEOHead } from '../components/SEOHead';

type AdminTab = 'overview' | 'inventory' | 'enquiries' | 'content';

const ENQUIRY_STATUSES: EnquiryStatus[] = ['New', 'Contacted', 'Follow-up', 'Completed', 'Closed'];
const INVENTORY_PAGE_SIZE = 8;

function createEmptyVehicleForm(): VehicleFormValues {
  return {
    listingRef: `UA-${Math.floor(1000 + Math.random() * 9000)}`,
    make: '',
    model: '',
    year: new Date().getFullYear(),
    condition: 'Foreign Used',
    bodyType: 'SUV',
    isLuxury: false,
    priceNgn: 25000000,
    mileageKm: 45000,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    engineCapacity: '3.5L V6',
    exteriorColor: 'White',
    interiorColor: 'Black Leather',
    description: '',
    images: ['/assets/aistudio/image_c692fe22.png'],
    status: 'Available',
    featured: false,
    isDemo: false,
  };
}

export function AdminPage() {
  const {
    vehicles,
    enquiries,
    siteContent,
    authReady,
    user,
    isAdminUser,
    demoAdminActive,
    usingDemoInventory,
    firebaseReady,
    signInAdmin,
    signOutAdmin,
    enableDemoAdmin,
    disableDemoAdmin,
    saveVehicle,
    deleteVehicle,
    updateEnquiryRecord,
    deleteEnquiryRecord,
    saveSiteContent,
    importVehiclesBatch,
    uploadVehicleImageFile,
    seedDemoToFirestore,
  } = useDealership();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [authError, setAuthError] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Inventory state
  const [invSearch, setInvSearch] = useState('');
  const [invCondition, setInvCondition] = useState('all');
  const [invStatus, setInvStatus] = useState('all');
  const [invPage, setInvPage] = useState(1);
  const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);
  const [vehicleFormOpen, setVehicleFormOpen] = useState(false);
  const [vehicleForm, setVehicleForm] = useState<VehicleFormValues>(createEmptyVehicleForm());
  const [vehicleErrors, setVehicleErrors] = useState<ValidationErrors<VehicleFormValues>>({});
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingVehicle, setSavingVehicle] = useState(false);
  const [deleteVehicleTarget, setDeleteVehicleTarget] = useState<Vehicle | null>(null);

  // Enquiry CRM state
  const [enqStatusFilter, setEnqStatusFilter] = useState('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [enqDraftStatus, setEnqDraftStatus] = useState<EnquiryStatus>('New');
  const [enqDraftNotes, setEnqDraftNotes] = useState('');
  const [deleteEnquiryTarget, setDeleteEnquiryTarget] = useState<Enquiry | null>(null);

  // Content Manager state
  const [contentForm, setContentForm] = useState(() => ({
    announcementText: siteContent.announcementText,
    heroHeadline: siteContent.heroHeadline,
    heroDescription: siteContent.heroDescription,
    businessDescription: siteContent.businessDescription,
    phone: siteContent.phone,
    whatsapp: siteContent.whatsapp,
    location: siteContent.location,
    sundayHours: siteContent.sundayHours,
    googleRating: siteContent.googleRating,
    googleReviewCount: siteContent.googleReviewCount,
    googleReviewsUrl: siteContent.googleReviewsUrl || '',
    faqs: siteContent.faqs,
    reviews: siteContent.reviews,
  }));

  const isAuthorized = isAdminUser || demoAdminActive;
  const isLiveFirebaseMode = isAdminUser;

  const notify = (msg: string) => {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(null), 4500);
  };

  // KPI Metrics computed strictly from actual stored records
  const totalVehicles = vehicles.length;
  const availableVehicles = vehicles.filter((v) => v.status === 'Available').length;
  const soldVehicles = vehicles.filter((v) => v.status === 'Sold').length;
  const totalEnquiries = enquiries.length;
  const pendingEnquiries = enquiries.filter(
    (e) => e.status === 'New' || e.status === 'Contacted' || e.status === 'Follow-up'
  ).length;

  const recentActivity = useMemo(() => {
    const vehicleEvents = vehicles.slice(0, 4).map((v) => ({
      id: `act-v-${v.id}`,
      label: `Vehicle listing: ${v.year} ${v.make} ${v.model} (${v.status})`,
      date: v.updatedAt,
    }));
    const enquiryEvents = enquiries.slice(0, 4).map((e) => ({
      id: `act-e-${e.id}`,
      label: `Enquiry from ${e.fullName} (${e.status})`,
      date: e.updatedAt,
    }));
    return [...enquiryEvents, ...vehicleEvents]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 6);
  }, [vehicles, enquiries]);

  const filteredInventory = useMemo(() => {
    return filterVehicles(vehicles, {
      search: invSearch,
      condition: invCondition,
      status: invStatus,
    });
  }, [vehicles, invSearch, invCondition, invStatus]);

  const totalInvPages = Math.max(1, Math.ceil(filteredInventory.length / INVENTORY_PAGE_SIZE));
  const pagedInventory = filteredInventory.slice(
    (invPage - 1) * INVENTORY_PAGE_SIZE,
    invPage * INVENTORY_PAGE_SIZE
  );

  const filteredEnquiries = useMemo(() => {
    if (enqStatusFilter === 'all') return enquiries;
    return enquiries.filter((e) => e.status === enqStatusFilter);
  }, [enquiries, enqStatusFilter]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInAdmin();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed or was cancelled.');
    }
  };

  const openNewVehicleModal = () => {
    setEditingVehicleId(null);
    setVehicleForm(createEmptyVehicleForm());
    setVehicleErrors({});
    setImageUrlInput('');
    setVehicleFormOpen(true);
  };

  const openEditVehicleModal = (v: Vehicle) => {
    setEditingVehicleId(v.id);
    setVehicleForm({
      listingRef: v.listingRef,
      make: v.make,
      model: v.model,
      year: v.year,
      condition: v.condition,
      bodyType: v.bodyType,
      isLuxury: v.isLuxury,
      priceNgn: v.priceNgn,
      mileageKm: v.mileageKm,
      transmission: v.transmission,
      fuelType: v.fuelType,
      engineCapacity: v.engineCapacity,
      exteriorColor: v.exteriorColor,
      interiorColor: v.interiorColor,
      description: v.description,
      images: v.images.length > 0 ? v.images : [],
      status: v.status,
      featured: v.featured,
      isDemo: v.isDemo,
    });
    setVehicleErrors({});
    setImageUrlInput('');
    setVehicleFormOpen(true);
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    if (vehicleForm.images.length >= 10) return;
    setVehicleForm((prev) => ({ ...prev, images: [...prev.images, trimmed] }));
    setImageUrlInput('');
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingImage(true);
    try {
      const added: string[] = [];
      for (const file of Array.from(files).slice(0, 10 - vehicleForm.images.length)) {
        const url = await uploadVehicleImageFile(file);
        added.push(url);
      }
      setVehicleForm((prev) => ({
        ...prev,
        images: [...prev.images, ...added].slice(0, 10),
      }));
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleVehicleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validateVehicleForm(vehicleForm);
    setVehicleErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSavingVehicle(true);
    try {
      const existing = editingVehicleId ? vehicles.find((v) => v.id === editingVehicleId) : null;
      const id =
        editingVehicleId ||
        `veh_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

      const mode = await saveVehicle({
        id,
        ...vehicleForm,
        createdAt: existing?.createdAt,
      });

      setVehicleFormOpen(false);
      notify(
        mode === 'firestore'
          ? 'Vehicle saved to Firestore.'
          : 'Vehicle saved in Local Demonstration Mode.'
      );
    } finally {
      setSavingVehicle(false);
    }
  };

  const handleQuickToggleStatus = async (v: Vehicle) => {
    const nextStatus: VehicleStatus = v.status === 'Available' ? 'Sold' : 'Available';
    await saveVehicle({ ...v, status: nextStatus });
    notify(`${v.year} ${v.make} ${v.model} marked ${nextStatus}.`);
  };

  const handleQuickToggleFeatured = async (v: Vehicle) => {
    await saveVehicle({ ...v, featured: !v.featured });
    notify(`${v.year} ${v.make} ${v.model} ${!v.featured ? 'featured on homepage' : 'removed from featured'}.`);
  };

  const handleConfirmDeleteVehicle = async () => {
    if (!deleteVehicleTarget) return;
    await deleteVehicle(deleteVehicleTarget.id);
    notify(`Deleted ${deleteVehicleTarget.year} ${deleteVehicleTarget.make} ${deleteVehicleTarget.model}.`);
    setDeleteVehicleTarget(null);
  };

  const handleExportCsv = () => {
    const csv = vehiclesToCsv(vehicles);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ultimate-autos-ng-inventory-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportCsv = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) {
      notify('CSV file must include a header row and at least one vehicle row.');
      return;
    }

    const headers = parseCsvLine(lines[0]);
    const items: Array<Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'>> = [];
    for (let i = 1; i < lines.length; i += 1) {
      const cols = parseCsvLine(lines[i]);
      const record: Record<string, string> = {};
      headers.forEach((h, idx) => {
        record[h] = cols[idx] || '';
      });
      if (!record.make || !record.model) continue;

      items.push({
        listingRef: (record.listingRef || `UA-IMP-${i}`).replace(/[^a-zA-Z0-9_-]/g, '-'),
        make: record.make,
        model: record.model,
        year: Number(record.year) || 2020,
        condition:
          record.condition === 'Locally Used'
            ? 'Locally Used'
            : record.condition === 'Brand New'
            ? 'Brand New'
            : 'Foreign Used',
        bodyType: (['SUV', 'Sedan', 'Luxury', 'Coupe', 'Convertible', 'Truck', 'Hatchback'].includes(
          record.bodyType
        )
          ? record.bodyType
          : 'Sedan') as VehicleBodyType,
        isLuxury: record.isLuxury === 'true',
        priceNgn: Number(record.priceNgn) || 0,
        mileageKm: Number(record.mileageKm) || 0,
        transmission: (['Automatic', 'Manual', 'CVT'].includes(record.transmission)
          ? record.transmission
          : 'Automatic') as VehicleTransmission,
        fuelType: (['Petrol', 'Hybrid', 'Diesel', 'Electric'].includes(record.fuelType)
          ? record.fuelType
          : 'Petrol') as VehicleFuelType,
        engineCapacity: record.engineCapacity || '2.5L',
        exteriorColor: record.exteriorColor || 'Silver',
        interiorColor: record.interiorColor || 'Black',
        description: record.description || '',
        images: ['/assets/aistudio/image_c00c1160.png'],
        status: record.status === 'Sold' ? 'Sold' : 'Available',
        featured: record.featured === 'true',
        isDemo: record.isDemo === 'true',
      });
    }

    if (items.length > 0) {
      const count = await importVehiclesBatch(items);
      notify(`Imported ${count} vehicle(s) from CSV.`);
    }
    e.target.value = '';
  };

  const openEnquiryDrawer = (enq: Enquiry) => {
    setSelectedEnquiry(enq);
    setEnqDraftStatus(enq.status);
    setEnqDraftNotes(enq.internalNotes || '');
  };

  const handleSaveEnquiry = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry) return;
    await updateEnquiryRecord(selectedEnquiry.id, enqDraftStatus, enqDraftNotes);
    setSelectedEnquiry((prev) =>
      prev ? { ...prev, status: enqDraftStatus, internalNotes: enqDraftNotes } : null
    );
    notify('Enquiry status and notes updated.');
  };

  const handleQuickEnquiryStatus = async (enq: Enquiry, nextStatus: EnquiryStatus) => {
    await updateEnquiryRecord(enq.id, nextStatus, enq.internalNotes || '');
    if (selectedEnquiry?.id === enq.id) {
      setEnqDraftStatus(nextStatus);
      setSelectedEnquiry({ ...enq, status: nextStatus });
    }
    notify(`Enquiry marked as ${nextStatus}.`);
  };

  const handleConfirmDeleteEnquiry = async () => {
    if (!deleteEnquiryTarget) return;
    await deleteEnquiryRecord(deleteEnquiryTarget.id);
    if (selectedEnquiry?.id === deleteEnquiryTarget.id) {
      setSelectedEnquiry(null);
    }
    notify('Enquiry deleted.');
    setDeleteEnquiryTarget(null);
  };

  const handleSaveContent = async (e: FormEvent) => {
    e.preventDefault();
    const mode = await saveSiteContent(contentForm);
    notify(
      mode === 'firestore'
        ? 'Site content updated in Firestore.'
        : 'Site content saved in Local Demonstration Mode.'
    );
  };

  const handleFaqChange = (idx: number, field: keyof FAQItem, value: string) => {
    setContentForm((prev) => ({
      ...prev,
      faqs: prev.faqs.map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    }));
  };

  const handleReviewChange = (idx: number, field: keyof ReviewExcerpt, value: string) => {
    setContentForm((prev) => ({
      ...prev,
      reviews: prev.reviews.map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    }));
  };

  // Auth / Access Gate
  if (!authReady) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-sm text-[#555860]">Checking dealership session...</p>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <>
        <SEOHead
          title="Dealership Admin Sign In | Ultimate Autos NG"
          description="Protected administration dashboard for Ultimate Autos NG."
        />
        <section className="max-w-[520px] mx-auto px-4 sm:px-6 py-20">
          <div className="bg-white border border-black/10 p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#101114] text-[#C8A45D] flex items-center justify-center">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#101114]">Dealership Admin</h1>
                <p className="text-xs text-[#6B6E75]">Ultimate Autos NG Management Console</p>
              </div>
            </div>

            {user && !isAdminUser && (
              <div className="p-4 bg-red-50 border border-red-200 text-xs text-red-800 space-y-2">
                <p className="font-semibold flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  <span>Account Not Authorized</span>
                </p>
                <p>
                  Signed in as <strong>{user.email}</strong>, which does not have dealership admin permissions in Firestore.
                </p>
                <button
                  type="button"
                  onClick={() => signOutAdmin()}
                  className="underline font-semibold cursor-pointer"
                >
                  Sign out
                </button>
              </div>
            )}

            {authError && (
              <p className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{authError}</p>
            )}

            <div className="space-y-3">
              {firebaseReady && (
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="w-full py-3 px-5 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B] transition-colors cursor-pointer"
                >
                  Sign in with Google (Firebase Admin)
                </button>
              )}

              <div className="pt-4 border-t border-black/10">
                <p className="text-xs text-[#555860] mb-3 leading-relaxed">
                  Want to manage inventory, enquiries, and content tools without signing in? Open the local browser workspace (changes stay on this browser only).
                </p>
                <button
                  type="button"
                  onClick={enableDemoAdmin}
                  className="w-full py-2.5 px-4 border border-black/20 text-xs font-semibold text-[#101114] hover:border-[#101114] transition-colors cursor-pointer"
                >
                  Open Local Admin Workspace
                </button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEOHead
        title="Admin Dashboard | Ultimate Autos NG"
        description="Manage inventory, customer enquiries, and website content for Ultimate Autos NG."
      />

      <div className="bg-[#101114] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#C8A45D]">
              {isLiveFirebaseMode ? 'LIVE FIREBASE MODE' : 'LOCAL BROWSER MODE'}
            </p>
            <h1 className="text-xl font-bold tracking-tight">Ultimate Autos NG Admin</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <Link to="/" className="text-[#A5A7AD] hover:text-white transition-colors">
              View Public Site
            </Link>
            {isLiveFirebaseMode ? (
              <button
                type="button"
                onClick={() => signOutAdmin()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-white hover:border-white cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out ({user?.email})</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                {firebaseReady && (
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    className="px-3 py-1.5 bg-[#C8A45D] text-[#08090B] font-semibold cursor-pointer"
                  >
                    Connect Firebase Admin
                  </button>
                )}
                <button
                  type="button"
                  onClick={disableDemoAdmin}
                  className="px-3 py-1.5 border border-white/20 text-white hover:border-white cursor-pointer"
                >
                  Exit Local Mode
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {!isLiveFirebaseMode && (
        <div className="bg-[#C8A45D]/15 border-b border-[#C8A45D]/40 text-[#101114]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-2.5 text-xs">
            <strong>Local Browser Mode:</strong> Changes made here persist in local browser storage only and do not write to the production Firestore database unless signed in as an authorized Firebase admin.
          </div>
        </div>
      )}

      {statusBanner && (
        <div role="status" className="bg-[#101114] text-white border-b border-[#C8A45D]/40">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-2.5 text-xs flex items-center gap-2">
            <Check className="w-4 h-4 text-[#C8A45D]" aria-hidden="true" />
            <span>{statusBanner}</span>
          </div>
        </div>
      )}

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8 items-start">
        {/* Sidebar Nav */}
        <aside className="bg-white border border-black/10 p-2 flex lg:flex-col gap-1 overflow-x-auto">
          {[
            { id: 'overview' as AdminTab, label: 'Overview', icon: LayoutDashboard },
            { id: 'inventory' as AdminTab, label: 'Inventory', icon: Car },
            { id: 'enquiries' as AdminTab, label: `Enquiries (${totalEnquiries})`, icon: MessageSquare },
            { id: 'content' as AdminTab, label: 'Site Content', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors duration-100 cursor-pointer ${
                  active
                    ? 'bg-[#101114] text-white'
                    : 'text-[#101114]/75 hover:bg-[#F5F5F3] hover:text-[#101114]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#C8A45D]' : ''}`} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Content */}
        <div className="space-y-6">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { label: 'Total Vehicles', value: totalVehicles },
                  { label: 'Available Vehicles', value: availableVehicles },
                  { label: 'Sold Vehicles', value: soldVehicles },
                  { label: 'Total Enquiries', value: totalEnquiries },
                  { label: 'Pending Enquiries', value: pendingEnquiries },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-white border border-black/10 p-5">
                    <p className="text-xs text-[#6B6E75]">{kpi.label}</p>
                    <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#101114]">
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>

              {isLiveFirebaseMode && usingDemoInventory && (
                <div className="bg-white border border-black/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-semibold text-[#101114]">
                      Firestore Inventory Is Currently Empty
                    </h2>
                    <p className="text-xs text-[#555860] mt-1">
                      Publish the flagship showroom catalog to Firestore or start adding dealership vehicles in Inventory.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const n = await seedDemoToFirestore();
                      notify(`Published ${n} showroom vehicles to Firestore.`);
                    }}
                    className="px-4 py-2.5 bg-[#C8A45D] text-[#08090B] text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Publish Showroom Catalog to Firestore
                  </button>
                </div>
              )}

              <div className="bg-white border border-black/10 p-6">
                <h2 className="text-base font-semibold text-[#101114] mb-4">Recent Activity</h2>
                {recentActivity.length === 0 ? (
                  <p className="text-sm text-[#555860]">No recorded activity yet.</p>
                ) : (
                  <ul className="divide-y divide-black/10 text-sm">
                    {recentActivity.map((act) => (
                      <li key={act.id} className="py-3 flex items-center justify-between gap-4">
                        <span className="text-[#101114]">{act.label}</span>
                        <span className="text-xs font-mono text-[#6B6E75] tabular-nums shrink-0">
                          {new Date(act.date).toLocaleDateString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          )}

          {/* INVENTORY TAB */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              <div className="bg-white border border-black/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 flex-1">
                  <div className="relative min-w-[220px] flex-1">
                    <Search className="w-4 h-4 text-[#6B6E75] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      type="search"
                      value={invSearch}
                      onChange={(e) => {
                        setInvSearch(e.target.value);
                        setInvPage(1);
                      }}
                      placeholder="Search inventory..."
                      aria-label="Search admin inventory"
                      className="w-full h-10 pl-9 pr-3 bg-[#F5F5F3] border border-black/15 text-sm"
                    />
                  </div>
                  <select
                    value={invCondition}
                    onChange={(e) => {
                      setInvCondition(e.target.value);
                      setInvPage(1);
                    }}
                    aria-label="Filter by condition"
                    className="h-10 px-3 bg-[#F5F5F3] border border-black/15 text-xs"
                  >
                    <option value="all">All Conditions</option>
                    <option value="Brand New">Brand New</option>
                    <option value="Foreign Used">Foreign Used</option>
                    <option value="Locally Used">Locally Used</option>
                  </select>
                  <select
                    value={invStatus}
                    onChange={(e) => {
                      setInvStatus(e.target.value);
                      setInvPage(1);
                    }}
                    aria-label="Filter by status"
                    className="h-10 px-3 bg-[#F5F5F3] border border-black/15 text-xs"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Available">Available</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-black/15 text-xs font-semibold text-[#101114] hover:border-[#101114] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Export CSV</span>
                  </button>

                  <label className="inline-flex items-center gap-1.5 px-3 py-2 border border-black/15 text-xs font-semibold text-[#101114] hover:border-[#101114] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Import CSV</span>
                    <input type="file" accept=".csv" onChange={handleImportCsv} className="sr-only" />
                  </label>

                  <button
                    type="button"
                    onClick={openNewVehicleModal}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C8A45D] text-[#08090B] text-xs font-semibold hover:bg-[#b5914a] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Vehicle</span>
                  </button>
                </div>
              </div>

              <div className="bg-white border border-black/10 overflow-x-auto">
                <table className="w-full min-w-[780px] text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-black/10 text-xs text-[#6B6E75] bg-[#F5F5F3]/60">
                      <th className="p-3.5 font-semibold">Vehicle</th>
                      <th className="p-3.5 font-semibold">Ref</th>
                      <th className="p-3.5 font-semibold">Condition</th>
                      <th className="p-3.5 font-semibold text-right">Price</th>
                      <th className="p-3.5 font-semibold">Status</th>
                      <th className="p-3.5 font-semibold">Featured</th>
                      <th className="p-3.5 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {pagedInventory.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-sm text-[#555860]">
                          No vehicles match your filter.
                        </td>
                      </tr>
                    ) : (
                      pagedInventory.map((v) => (
                        <tr key={v.id} className="hover:bg-[#F5F5F3]/50">
                          <td className="p-3.5">
                            <div className="flex items-center gap-3">
                              <div className="w-14 h-10 bg-[#101114] overflow-hidden shrink-0">
                                <VehicleImage
                                  src={v.images[0]}
                                  alt={`${v.year} ${v.make} ${v.model}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-semibold text-[#101114]">
                                  {v.year} {v.make} {v.model}
                                </p>
                                <p className="text-xs text-[#6B6E75]">
                                  {v.bodyType} · {formatMileage(v.mileageKm)}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="p-3.5 font-mono text-xs text-[#555860]">{v.listingRef}</td>
                          <td className="p-3.5 text-xs">{v.condition}</td>
                          <td className="p-3.5 text-right font-mono tabular-nums font-medium">
                            {formatNaira(v.priceNgn)}
                          </td>
                          <td className="p-3.5">
                            <button
                              type="button"
                              onClick={() => handleQuickToggleStatus(v)}
                              className={`px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                                v.status === 'Available'
                                  ? 'bg-[#101114] text-white border-[#101114]'
                                  : 'bg-[#F5F5F3] text-[#555860] border-black/15'
                              }`}
                            >
                              {v.status}
                            </button>
                          </td>
                          <td className="p-3.5">
                            <button
                              type="button"
                              onClick={() => handleQuickToggleFeatured(v)}
                              className={`px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                                v.featured
                                  ? 'bg-[#C8A45D]/20 text-[#101114] border-[#C8A45D]'
                                  : 'bg-white text-[#6B6E75] border-black/15'
                              }`}
                            >
                              {v.featured ? 'Featured' : 'Standard'}
                            </button>
                          </td>
                          <td className="p-3.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditVehicleModal(v)}
                                aria-label={`Edit ${v.year} ${v.make} ${v.model}`}
                                className="p-2 border border-black/15 hover:border-[#101114] text-[#101114] cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteVehicleTarget(v)}
                                aria-label={`Delete ${v.year} ${v.make} ${v.model}`}
                                className="p-2 border border-black/15 hover:border-red-600 text-red-700 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {totalInvPages > 1 && (
                <div className="flex items-center justify-between text-xs text-[#555860]">
                  <span>
                    Page {invPage} of {totalInvPages}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={invPage <= 1}
                      onClick={() => setInvPage((p) => p - 1)}
                      className="px-3 py-1.5 border border-black/15 bg-white disabled:opacity-50 cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={invPage >= totalInvPages}
                      onClick={() => setInvPage((p) => p + 1)}
                      className="px-3 py-1.5 border border-black/15 bg-white disabled:opacity-50 cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ENQUIRIES TAB */}
          {activeTab === 'enquiries' && (
            <div className="space-y-4">
              <div className="bg-white border border-black/10 p-4 flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-base font-semibold text-[#101114]">Enquiry CRM</h2>
                <select
                  value={enqStatusFilter}
                  onChange={(e) => setEnqStatusFilter(e.target.value)}
                  aria-label="Filter enquiries by status"
                  className="h-9 px-3 bg-[#F5F5F3] border border-black/15 text-xs"
                >
                  <option value="all">All Statuses</option>
                  {ENQUIRY_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-white border border-black/10 divide-y divide-black/10">
                  {filteredEnquiries.length === 0 ? (
                    <div className="p-10 text-center text-sm text-[#555860]">
                      No enquiries recorded yet. Submissions from the Contact and Request a Vehicle pages appear here.
                    </div>
                  ) : (
                    filteredEnquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className={`p-4 flex items-start justify-between gap-4 ${
                          selectedEnquiry?.id === enq.id ? 'bg-[#F5F5F3]' : ''
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6E75]">
                            <span className="font-mono uppercase text-[#101114] font-semibold">
                              {enq.status}
                            </span>
                            <span>·</span>
                            <span>{enq.type === 'vehicle_request' ? 'Vehicle Request' : 'Contact Enquiry'}</span>
                            <span>·</span>
                            <span className="tabular-nums">
                              {new Date(enq.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-[#101114]">{enq.fullName}</p>
                          <p className="text-xs text-[#555860]">
                            {enq.phone}
                            {enq.preferredMake ? ` · Looking for: ${enq.preferredYear || ''} ${enq.preferredMake} ${enq.preferredModel || ''}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEnquiryDrawer(enq)}
                            className="px-3 py-1.5 border border-black/15 text-xs font-semibold text-[#101114] hover:border-[#101114] cursor-pointer"
                          >
                            Manage
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteEnquiryTarget(enq)}
                            aria-label={`Delete enquiry from ${enq.fullName}`}
                            className="p-1.5 border border-black/15 text-red-700 hover:border-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="lg:col-span-5 bg-white border border-black/10 p-6">
                  {selectedEnquiry ? (
                    <form onSubmit={handleSaveEnquiry} className="space-y-4">
                      <div className="border-b border-black/10 pb-3">
                        <p className="text-xs font-mono text-[#6B6E75]">{selectedEnquiry.id}</p>
                        <h3 className="text-lg font-bold text-[#101114] mt-1">
                          {selectedEnquiry.fullName}
                        </h3>
                        <p className="text-xs text-[#555860] mt-1">
                          Phone: {selectedEnquiry.phone}
                          {selectedEnquiry.whatsapp ? ` · WhatsApp: ${selectedEnquiry.whatsapp}` : ''}
                          {selectedEnquiry.email ? ` · ${selectedEnquiry.email}` : ''}
                        </p>
                      </div>

                      {(selectedEnquiry.preferredMake || selectedEnquiry.vehicleTitle) && (
                        <div className="text-xs bg-[#F5F5F3] p-3 border border-black/10 space-y-1">
                          <p className="font-semibold text-[#101114]">Requested Vehicle Details</p>
                          <p>
                            {selectedEnquiry.vehicleTitle ||
                              `${selectedEnquiry.preferredYear || ''} ${selectedEnquiry.preferredMake || ''} ${selectedEnquiry.preferredModel || ''}`}
                          </p>
                          {selectedEnquiry.condition && <p>Condition: {selectedEnquiry.condition}</p>}
                          {selectedEnquiry.budgetRange && <p>Budget: {selectedEnquiry.budgetRange}</p>}
                        </div>
                      )}

                      {selectedEnquiry.message && (
                        <div className="text-xs text-[#555860]">
                          <p className="font-semibold text-[#101114] mb-1">Customer Message</p>
                          <p className="leading-relaxed">{selectedEnquiry.message}</p>
                        </div>
                      )}

                      <div>
                        <label htmlFor="enq-status" className="block text-xs font-semibold text-[#101114] mb-1">
                          Status
                        </label>
                        <select
                          id="enq-status"
                          value={enqDraftStatus}
                          onChange={(e) => setEnqDraftStatus(e.target.value as EnquiryStatus)}
                          className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                        >
                          {ENQUIRY_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="enq-notes" className="block text-xs font-semibold text-[#101114] mb-1">
                          Internal Notes
                        </label>
                        <textarea
                          id="enq-notes"
                          rows={3}
                          value={enqDraftNotes}
                          onChange={(e) => setEnqDraftNotes(e.target.value)}
                          className="w-full p-3 bg-[#F5F5F3] border border-black/15 text-sm"
                        />
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="submit"
                          className="px-4 py-2 bg-[#101114] text-white text-xs font-semibold cursor-pointer"
                        >
                          Save Update
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickEnquiryStatus(selectedEnquiry, 'Contacted')}
                          className="px-3 py-2 border border-black/20 text-xs font-semibold cursor-pointer"
                        >
                          Mark Contacted
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickEnquiryStatus(selectedEnquiry, 'Completed')}
                          className="px-3 py-2 border border-black/20 text-xs font-semibold cursor-pointer"
                        >
                          Mark Completed
                        </button>
                      </div>
                    </form>
                  ) : (
                    <p className="text-sm text-[#555860]">
                      Select an enquiry from the list to inspect customer details, update status, or record internal notes.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* CONTENT MANAGER TAB */}
          {activeTab === 'content' && (
            <form onSubmit={handleSaveContent} className="bg-white border border-black/10 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <h2 className="text-lg font-bold text-[#101114]">Website Content Management</h2>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#C8A45D] text-[#08090B] text-xs font-semibold hover:bg-[#b5914a] cursor-pointer"
                >
                  Save All Content
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="cnt-ann" className="block text-xs font-semibold text-[#101114] mb-1">
                    Website Announcement
                  </label>
                  <input
                    id="cnt-ann"
                    type="text"
                    value={contentForm.announcementText}
                    onChange={(e) => setContentForm({ ...contentForm, announcementText: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="cnt-hero-title" className="block text-xs font-semibold text-[#101114] mb-1">
                    Homepage Headline
                  </label>
                  <input
                    id="cnt-hero-title"
                    type="text"
                    value={contentForm.heroHeadline}
                    onChange={(e) => setContentForm({ ...contentForm, heroHeadline: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="cnt-hero-desc" className="block text-xs font-semibold text-[#101114] mb-1">
                    Homepage Description
                  </label>
                  <textarea
                    id="cnt-hero-desc"
                    rows={2}
                    value={contentForm.heroDescription}
                    onChange={(e) => setContentForm({ ...contentForm, heroDescription: e.target.value })}
                    className="w-full p-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="cnt-biz-desc" className="block text-xs font-semibold text-[#101114] mb-1">
                    Business Description
                  </label>
                  <textarea
                    id="cnt-biz-desc"
                    rows={2}
                    value={contentForm.businessDescription}
                    onChange={(e) => setContentForm({ ...contentForm, businessDescription: e.target.value })}
                    className="w-full p-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="cnt-phone" className="block text-xs font-semibold text-[#101114] mb-1">
                    Contact Phone
                  </label>
                  <input
                    id="cnt-phone"
                    type="text"
                    value={contentForm.phone}
                    onChange={(e) => setContentForm({ ...contentForm, phone: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="cnt-wa" className="block text-xs font-semibold text-[#101114] mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    id="cnt-wa"
                    type="text"
                    value={contentForm.whatsapp}
                    onChange={(e) => setContentForm({ ...contentForm, whatsapp: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="cnt-loc" className="block text-xs font-semibold text-[#101114] mb-1">
                    Dealership Location
                  </label>
                  <input
                    id="cnt-loc"
                    type="text"
                    value={contentForm.location}
                    onChange={(e) => setContentForm({ ...contentForm, location: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="cnt-rev-url" className="block text-xs font-semibold text-[#101114] mb-1">
                    Verified Google Reviews URL (Optional)
                  </label>
                  <input
                    id="cnt-rev-url"
                    type="url"
                    value={contentForm.googleReviewsUrl}
                    onChange={(e) => setContentForm({ ...contentForm, googleReviewsUrl: e.target.value })}
                    placeholder="https://g.page/..."
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>
              </div>

              {/* FAQs Editor */}
              <div className="pt-4 border-t border-black/10 space-y-3">
                <h3 className="text-sm font-semibold text-[#101114]">FAQs ({contentForm.faqs.length})</h3>
                {contentForm.faqs.map((faq, idx) => (
                  <div key={faq.id} className="p-4 bg-[#F5F5F3] border border-black/10 space-y-2">
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => handleFaqChange(idx, 'question', e.target.value)}
                      aria-label={`FAQ ${idx + 1} question`}
                      className="w-full h-9 px-3 bg-white border border-black/15 text-xs font-semibold"
                    />
                    <textarea
                      rows={2}
                      value={faq.answer}
                      onChange={(e) => handleFaqChange(idx, 'answer', e.target.value)}
                      aria-label={`FAQ ${idx + 1} answer`}
                      className="w-full p-2.5 bg-white border border-black/15 text-xs"
                    />
                  </div>
                ))}
              </div>

              {/* Reviews Editor */}
              <div className="pt-4 border-t border-black/10 space-y-3">
                <h3 className="text-sm font-semibold text-[#101114]">Review Excerpts</h3>
                {contentForm.reviews.map((rev, idx) => (
                  <div key={rev.id} className="p-4 bg-[#F5F5F3] border border-black/10 space-y-2">
                    <textarea
                      rows={2}
                      value={rev.quote}
                      onChange={(e) => handleReviewChange(idx, 'quote', e.target.value)}
                      aria-label={`Review ${idx + 1} quote`}
                      className="w-full p-2.5 bg-white border border-black/15 text-xs"
                    />
                  </div>
                ))}
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Add / Edit Vehicle Modal */}
      {vehicleFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={editingVehicleId ? 'Edit vehicle listing' : 'Add new vehicle listing'}
            className="bg-white border border-black/15 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8"
          >
            <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-6">
              <h2 className="text-xl font-bold text-[#101114]">
                {editingVehicleId ? 'Edit Vehicle Listing' : 'Add New Vehicle'}
              </h2>
              <button
                type="button"
                onClick={() => setVehicleFormOpen(false)}
                className="text-xs font-semibold text-[#555860] hover:text-[#101114] cursor-pointer"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleVehicleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Listing Reference *</label>
                  <input
                    type="text"
                    value={vehicleForm.listingRef}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, listingRef: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm font-mono"
                  />
                  {vehicleErrors.listingRef && (
                    <p className="text-xs text-red-700 mt-1">{vehicleErrors.listingRef}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Make *</label>
                  <input
                    type="text"
                    value={vehicleForm.make}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, make: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                  {vehicleErrors.make && <p className="text-xs text-red-700 mt-1">{vehicleErrors.make}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Model *</label>
                  <input
                    type="text"
                    value={vehicleForm.model}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, model: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                  {vehicleErrors.model && <p className="text-xs text-red-700 mt-1">{vehicleErrors.model}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Year *</label>
                  <input
                    type="number"
                    value={vehicleForm.year}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, year: Number(e.target.value) })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm tabular-nums"
                  />
                  {vehicleErrors.year && <p className="text-xs text-red-700 mt-1">{vehicleErrors.year}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Price (NGN) *</label>
                  <input
                    type="number"
                    value={vehicleForm.priceNgn}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, priceNgn: Number(e.target.value) })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm tabular-nums"
                  />
                  {vehicleErrors.priceNgn && (
                    <p className="text-xs text-red-700 mt-1">{vehicleErrors.priceNgn}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Mileage (km) *</label>
                  <input
                    type="number"
                    value={vehicleForm.mileageKm}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, mileageKm: Number(e.target.value) })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Condition</label>
                  <select
                    value={vehicleForm.condition}
                    onChange={(e) =>
                      setVehicleForm({ ...vehicleForm, condition: e.target.value as VehicleCondition })
                    }
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  >
                    <option value="Brand New">Brand New</option>
                    <option value="Foreign Used">Foreign Used</option>
                    <option value="Locally Used">Locally Used</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Body Type</label>
                  <select
                    value={vehicleForm.bodyType}
                    onChange={(e) =>
                      setVehicleForm({ ...vehicleForm, bodyType: e.target.value as VehicleBodyType })
                    }
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  >
                    <option value="SUV">SUV</option>
                    <option value="Sedan">Sedan</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Coupe">Coupe</option>
                    <option value="Convertible">Convertible</option>
                    <option value="Truck">Truck</option>
                    <option value="Hatchback">Hatchback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Transmission</label>
                  <select
                    value={vehicleForm.transmission}
                    onChange={(e) =>
                      setVehicleForm({
                        ...vehicleForm,
                        transmission: e.target.value as VehicleTransmission,
                      })
                    }
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                    <option value="CVT">CVT</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Fuel Type</label>
                  <select
                    value={vehicleForm.fuelType}
                    onChange={(e) =>
                      setVehicleForm({ ...vehicleForm, fuelType: e.target.value as VehicleFuelType })
                    }
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Engine Capacity</label>
                  <input
                    type="text"
                    value={vehicleForm.engineCapacity}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, engineCapacity: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Status</label>
                  <select
                    value={vehicleForm.status}
                    onChange={(e) =>
                      setVehicleForm({ ...vehicleForm, status: e.target.value as VehicleStatus })
                    }
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  >
                    <option value="Available">Available</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Exterior Colour</label>
                  <input
                    type="text"
                    value={vehicleForm.exteriorColor}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, exteriorColor: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Interior Colour</label>
                  <input
                    type="text"
                    value={vehicleForm.interiorColor}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, interiorColor: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F5F5F3] border border-black/15 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  value={vehicleForm.description}
                  onChange={(e) => setVehicleForm({ ...vehicleForm, description: e.target.value })}
                  className="w-full p-3 bg-[#F5F5F3] border border-black/15 text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-6 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vehicleForm.featured}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, featured: e.target.checked })}
                  />
                  <span>Feature on Homepage</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vehicleForm.isLuxury}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, isLuxury: e.target.checked })}
                  />
                  <span>Include in Luxury Category</span>
                </label>
              </div>

              {/* Images & Preview */}
              <div className="border-t border-black/10 pt-4 space-y-3">
                <label className="block text-xs font-semibold">
                  Vehicle Images ({vehicleForm.images.length}/10)
                </label>

                <div className="flex flex-wrap gap-2">
                  <input
                    type="url"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    placeholder="Paste image URL or /assets/..."
                    className="flex-1 min-w-[200px] h-10 px-3 bg-[#F5F5F3] border border-black/15 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    className="px-4 h-10 border border-black/20 text-xs font-semibold cursor-pointer"
                  >
                    Add URL
                  </button>
                  <label className="inline-flex items-center gap-1.5 px-4 h-10 bg-[#101114] text-white text-xs font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Files'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      className="sr-only"
                    />
                  </label>
                </div>

                {vehicleErrors.images && (
                  <p className="text-xs text-red-700">{vehicleErrors.images}</p>
                )}

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {vehicleForm.images.map((img, idx) => (
                    <div key={`${img}-${idx}`} className="relative aspect-[4/3] bg-[#101114] border border-black/10">
                      <VehicleImage src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setVehicleForm((prev) => ({
                            ...prev,
                            images: prev.images.filter((_, i) => i !== idx),
                          }))
                        }
                        aria-label={`Remove image ${idx + 1}`}
                        className="absolute top-1 right-1 bg-black/80 text-white text-[10px] px-1.5 py-0.5 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setVehicleFormOpen(false)}
                  className="px-5 py-2.5 border border-black/20 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingVehicle}
                  className="px-6 py-2.5 bg-[#C8A45D] text-[#08090B] text-xs font-semibold hover:bg-[#b5914a] disabled:opacity-60 cursor-pointer"
                >
                  {savingVehicle ? 'Saving...' : 'Save Vehicle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Vehicle Confirmation Modal */}
      {deleteVehicleTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div role="dialog" aria-modal="true" className="bg-white border border-black/15 max-w-md w-full p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#101114]">Confirm Vehicle Deletion</h2>
            <p className="text-sm text-[#555860]">
              Are you sure you want to delete{' '}
              <strong>
                {deleteVehicleTarget.year} {deleteVehicleTarget.make} {deleteVehicleTarget.model}
              </strong>{' '}
              ({deleteVehicleTarget.listingRef})? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteVehicleTarget(null)}
                className="px-4 py-2 border border-black/20 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteVehicle}
                className="px-4 py-2 bg-red-700 text-white text-xs font-semibold hover:bg-red-800 cursor-pointer"
              >
                Delete Vehicle
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Enquiry Confirmation Modal */}
      {deleteEnquiryTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div role="dialog" aria-modal="true" className="bg-white border border-black/15 max-w-md w-full p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#101114]">Confirm Enquiry Deletion</h2>
            <p className="text-sm text-[#555860]">
              Delete enquiry from <strong>{deleteEnquiryTarget.fullName}</strong>?
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteEnquiryTarget(null)}
                className="px-4 py-2 border border-black/20 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteEnquiry}
                className="px-4 py-2 bg-red-700 text-white text-xs font-semibold hover:bg-red-800 cursor-pointer"
              >
                Delete Enquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
