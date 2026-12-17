import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Home as HomeIcon,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  PlusCircle,
  Search,
  Settings as SettingsIcon,
  Trash2,
  X,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { PROPERTY_CATEGORIES, PROPERTY_STATUS } from '../data/properties';
import { inquiryService } from '../services/inquiryService';
import { propertyService } from '../services/propertyService';

const NAV_TABS = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'add-property', label: 'Add Property', icon: PlusCircle },
  { id: 'manage-properties', label: 'Manage Properties', icon: Building2 },
  { id: 'inquiries', label: 'Customer Inquiries', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

const INITIAL_NEW_PROPERTY = {
  title: '',
  location: 'DHA Lahore',
  sector: '',
  category: 'Residential Plot',
  purpose: 'Plots & Files',
  size: '5 Marla',
  pricePKR: '',
  priceFormatted: '',
  status: PROPERTY_STATUS.AVAILABLE,
  image: '/images/dha-lahore.jpg',
  description: '',
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [properties, setProperties] = useState(() => propertyService.listAllProperties());
  const [inquiries, setInquiries] = useState(() => inquiryService.listInquiries());
  const [propertySearch, setPropertySearch] = useState('');

  const [newProperty, setNewProperty] = useState(INITIAL_NEW_PROPERTY);
  const [propertyNotice, setPropertyNotice] = useState('');
  const [propertyError, setPropertyError] = useState('');

  const activeListingsCount = useMemo(
    () => properties.filter((p) => p.status !== PROPERTY_STATUS.SOLD).length,
    [properties]
  );

  const filteredProperties = useMemo(() => {
    const q = propertySearch.trim().toLowerCase();
    if (!q) return properties;
    return properties.filter((p) =>
      `${p.title} ${p.location} ${p.category} ${p.sector}`.toLowerCase().includes(q)
    );
  }, [properties, propertySearch]);

  const handleLogout = () => {
    try {
      window.sessionStorage.removeItem('ab_admin_session');
    } catch {
      // Ignore storage errors
    }
    navigate('/admin');
  };

  const handleAddProperty = (e) => {
    e.preventDefault();
    if (!newProperty.title.trim() || !newProperty.priceFormatted.trim()) {
      setPropertyError('Please enter a property title and formatted PKR price.');
      return;
    }

    const numericPrice = Number(newProperty.pricePKR) || 15000000;
    const priceRangeKey =
      numericPrice < 20000000 ? 'under-2cr' : numericPrice <= 40000000 ? '2cr-4cr' : 'above-4cr';

    const updated = propertyService.createProperty({
      ...newProperty,
      pricePKR: numericPrice,
      priceRangeKey,
      sector: newProperty.sector.trim() || 'Prime Block',
      description:
        newProperty.description.trim() ||
        'Curated property listing added via Khan Real Estate Admin Dashboard.',
    });

    setProperties(updated);
    setNewProperty(INITIAL_NEW_PROPERTY);
    setPropertyError('');
    setPropertyNotice('Property listing added successfully.');
    setActiveTab('manage-properties');
  };

  const handleStatusChange = (id, status) => {
    setProperties(propertyService.updatePropertyStatus(id, status));
  };

  const handleDeleteProperty = (id) => {
    setProperties(propertyService.deleteProperty(id));
  };

  const handleInquiryStatus = (id, status) => {
    setInquiries(inquiryService.updateInquiryStatus(id, status));
  };

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
    setPropertyNotice('');
    setPropertyError('');
  };

  return (
    <div className="flex min-h-screen bg-[#F5F4F0] text-[#141414]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`flex w-72 shrink-0 flex-col bg-[#141414] text-white transition-transform duration-300 max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 ${
          sidebarOpen ? 'max-lg:translate-x-0' : 'max-lg:-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C5A059]/40 bg-[#1F1F23]">
              <HomeIcon className="h-4 w-4 text-[#C5A059]" />
            </div>
            <div>
              <span className="font-display block text-base font-bold tracking-tight">
                {COMPANY_CONFIG.name}
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                Admin Dashboard
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-white/60 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 px-4 py-6" aria-label="Admin Sidebar Navigation">
          {NAV_TABS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#C5A059] font-semibold text-[#141414]'
                    : 'text-white/75 hover:bg-white/8 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-[#141414]' : 'text-[#C5A059]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-4">
          <Link
            to="/"
            className="flex w-full items-center justify-between rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-xs font-medium text-white/80 transition-colors hover:border-[#C5A059]/50 hover:text-white"
          >
            <span>View Public Website</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#C5A059]" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-300 transition-colors hover:bg-red-500/15 hover:text-red-200"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E5E5E0] bg-white/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E5E0] text-[#141414] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold text-[#141414] sm:text-xl">
                {NAV_TABS.find((t) => t.id === activeTab)?.label}
              </h1>
              <p className="hidden text-xs text-[#6E6E6A] sm:block">
                {COMPANY_CONFIG.name} • Inventory &amp; Inquiry Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => selectTab('add-property')}
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A2A] sm:px-5 sm:py-2.5"
            >
              <PlusCircle className="h-3.5 w-3.5 text-[#C5A059]" />
              <span>Add Property</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="hidden items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-2 text-xs font-semibold text-[#141414] transition-colors hover:border-[#141414] sm:inline-flex"
            >
              <LogOut className="h-3.5 w-3.5 text-[#9E7B36]" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          {propertyNotice && (
            <div className="mb-6 flex items-center gap-2.5 rounded-2xl border border-[#C5A059]/40 bg-[#C5A059]/12 px-4 py-3 text-sm font-medium text-[#141414]">
              <CheckCircle2 className="h-4 w-4 text-[#9E7B36]" />
              <span>{propertyNotice}</span>
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                      Total Properties
                    </p>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#141414] text-[#C5A059]">
                      <Building2 className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="font-display mt-4 text-3xl font-bold text-[#141414]">
                    {properties.length}
                  </p>
                  <p className="mt-1 text-xs text-[#6E6E6A]">
                    Across DHA Lahore, Al-Rehman Garden &amp; Bahria Town
                  </p>
                </div>

                <div className="rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                      Active Listings
                    </p>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A059]/15 text-[#9E7B36]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="font-display mt-4 text-3xl font-bold text-[#141414]">
                    {activeListingsCount}
                  </p>
                  <p className="mt-1 text-xs text-[#6E6E6A]">
                    Currently visible on public website
                  </p>
                </div>

                <div className="rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                      Total Inquiries
                    </p>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#141414]">
                      <MessageSquare className="h-5 w-5 text-[#C5A059]" />
                    </div>
                  </div>
                  <p className="font-display mt-4 text-3xl font-bold text-[#141414]">
                    {inquiries.length}
                  </p>
                  <p className="mt-1 text-xs text-[#6E6E6A]">
                    Customer leads &amp; consultation requests
                  </p>
                </div>
              </div>

              {/* Recent Listings & Inquiries */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-4">
                    <h2 className="font-display text-lg font-bold text-[#141414]">
                      Recent Property Listings
                    </h2>
                    <button
                      type="button"
                      onClick={() => selectTab('manage-properties')}
                      className="text-xs font-semibold text-[#9E7B36] hover:underline"
                    >
                      Manage All
                    </button>
                  </div>
                  <div className="mt-4 divide-y divide-[#F0EFEA]">
                    {properties.slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-12 w-16 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#141414]">
                              {item.title}
                            </p>
                            <p className="flex items-center gap-1 text-xs text-[#6E6E6A]">
                              <MapPin className="h-3 w-3 text-[#C5A059]" />
                              {item.location} · {item.priceFormatted}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#F8F7F4] px-3 py-1 text-xs font-semibold text-[#141414]">
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-4">
                    <h2 className="font-display text-lg font-bold text-[#141414]">
                      Latest Customer Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => selectTab('inquiries')}
                      className="text-xs font-semibold text-[#9E7B36] hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="mt-4 space-y-3.5">
                    {inquiries.slice(0, 3).map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-2xl border border-[#F0EFEA] bg-[#F8F7F4] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-[#141414]">{inq.fullName}</p>
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#9E7B36]">
                            {inq.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-[#4A4A46]">
                          {inq.propertyInterest} • {inq.preferredLocation}
                        </p>
                        <p className="mt-1.5 line-clamp-2 text-xs text-[#6E6E6A]">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ADD PROPERTY TAB */}
          {activeTab === 'add-property' && (
            <div className="mx-auto max-w-3xl rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#141414]">
                Add New Property Listing
              </h2>
              <p className="mt-1 text-sm text-[#5C5C58]">
                Publish a new sample or live property entry to the Khan Real Estate inventory.
              </p>

              {propertyError && (
                <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                  {propertyError}
                </div>
              )}

              <form onSubmit={handleAddProperty} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="prop-title"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                  >
                    Property Title *
                  </label>
                  <input
                    id="prop-title"
                    type="text"
                    value={newProperty.title}
                    onChange={(e) => setNewProperty((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. 10 Marla Residential Plot – DHA Lahore"
                    className="w-full rounded-xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="prop-location"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                    >
                      Location
                    </label>
                    <select
                      id="prop-location"
                      value={newProperty.location}
                      onChange={(e) => setNewProperty((p) => ({ ...p, location: e.target.value }))}
                      className="w-full rounded-xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none"
                    >
                      <option value="DHA Lahore">DHA Lahore</option>
                      <option value="Al-Rehman Garden">Al-Rehman Garden</option>
                      <option value="Bahria Town Lahore">Bahria Town Lahore</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="prop-sector"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                    >
                      Phase / Sector
                    </label>
                    <input
                      id="prop-sector"
                      type="text"
                      value={newProperty.sector}
                      onChange={(e) => setNewProperty((p) => ({ ...p, sector: e.target.value }))}
                      placeholder="e.g. Phase 6 / Sector L"
                      className="w-full rounded-xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="prop-category"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                    >
                      Category
                    </label>
                    <select
                      id="prop-category"
                      value={newProperty.category}
                      onChange={(e) => setNewProperty((p) => ({ ...p, category: e.target.value }))}
                      className="w-full rounded-xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none"
                    >
                      {PROPERTY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="prop-size"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                    >
                      Property Size
                    </label>
                    <input
                      id="prop-size"
                      type="text"
                      value={newProperty.size}
                      onChange={(e) => setNewProperty((p) => ({ ...p, size: e.target.value }))}
                      placeholder="e.g. 5 Marla"
                      className="w-full rounded-xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prop-price-formatted"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                    >
                      Price (PKR Display) *
                    </label>
                    <input
                      id="prop-price-formatted"
                      type="text"
                      value={newProperty.priceFormatted}
                      onChange={(e) =>
                        setNewProperty((p) => ({ ...p, priceFormatted: e.target.value }))
                      }
                      placeholder="e.g. PKR 2.40 Crore"
                      className="w-full rounded-xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="prop-description"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                  >
                    Description
                  </label>
                  <textarea
                    id="prop-description"
                    rows={3}
                    value={newProperty.description}
                    onChange={(e) => setNewProperty((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Key highlights, street width, proximity to parks and commercial zones..."
                    className="w-full rounded-xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2A2A2A]"
                  >
                    <PlusCircle className="h-4 w-4 text-[#C5A059]" />
                    <span>Save Property Listing</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTab('manage-properties')}
                    className="rounded-full border border-[#E5E5E0] px-5 py-3 text-sm font-semibold text-[#4A4A46] hover:border-[#141414] hover:text-[#141414]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* MANAGE PROPERTIES TAB */}
          {activeTab === 'manage-properties' && (
            <div className="rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft">
              <div className="flex flex-col justify-between gap-4 border-b border-[#F0EFEA] pb-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#141414]">
                    Manage Properties ({filteredProperties.length})
                  </h2>
                  <p className="text-xs text-[#6E6E6A]">
                    Update listing availability status or remove outdated demo records.
                  </p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E6A]" />
                  <input
                    type="text"
                    value={propertySearch}
                    onChange={(e) => setPropertySearch(e.target.value)}
                    placeholder="Search title or location..."
                    className="w-full rounded-full border border-[#E5E5E0] bg-[#F8F7F4] py-2 pl-10 pr-4 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#F0EFEA] text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                      <th className="pb-3 pr-4">Property</th>
                      <th className="pb-3 pr-4">Location</th>
                      <th className="pb-3 pr-4">Size &amp; Type</th>
                      <th className="pb-3 pr-4">Price</th>
                      <th className="pb-3 pr-4">Status</th>
                      <th className="pb-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EFEA]">
                    {filteredProperties.map((prop) => (
                      <tr key={prop.id} className="hover:bg-[#F8F7F4]/70">
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={prop.image}
                              alt={prop.title}
                              className="h-11 w-14 rounded-lg object-cover"
                            />
                            <span className="font-semibold text-[#141414]">{prop.title}</span>
                          </div>
                        </td>
                        <td className="py-4 pr-4 text-[#4A4A46]">
                          {prop.location}
                          <span className="block text-xs text-[#6E6E6A]">{prop.sector}</span>
                        </td>
                        <td className="py-4 pr-4 text-[#4A4A46]">
                          {prop.size}
                          <span className="block text-xs text-[#6E6E6A]">{prop.category}</span>
                        </td>
                        <td className="py-4 pr-4 font-semibold text-[#141414]">
                          {prop.priceFormatted}
                        </td>
                        <td className="py-4 pr-4">
                          <select
                            aria-label={`Status for ${prop.title}`}
                            value={prop.status}
                            onChange={(e) => handleStatusChange(prop.id, e.target.value)}
                            className="rounded-lg border border-[#E5E5E0] bg-[#F8F7F4] px-2.5 py-1.5 text-xs font-semibold text-[#141414] focus:border-[#C5A059] focus:outline-none"
                          >
                            {Object.values(PROPERTY_STATUS).map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteProperty(prop.id)}
                            aria-label={`Delete ${prop.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6E6E6A] transition-colors hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CUSTOMER INQUIRIES TAB */}
          {activeTab === 'inquiries' && (
            <div className="rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft">
              <div className="border-b border-[#F0EFEA] pb-5">
                <h2 className="font-display text-xl font-bold text-[#141414]">
                  Customer Inquiries ({inquiries.length})
                </h2>
                <p className="text-xs text-[#6E6E6A]">
                  Leads received from the public contact form and sample client queue.
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E5E0] bg-[#F8F7F4] p-5 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-base font-bold text-[#141414]">
                          {inq.fullName}
                        </h3>
                        <span className="rounded-full bg-white px-3 py-0.5 text-xs font-medium text-[#4A4A46]">
                          {inq.phone}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#9E7B36]">
                        {inq.propertyInterest} • {inq.preferredLocation}
                      </p>
                      <p className="text-sm text-[#4A4A46]">{inq.message}</p>
                    </div>

                    <div className="shrink-0">
                      <select
                        aria-label={`Inquiry status for ${inq.fullName}`}
                        value={inq.status}
                        onChange={(e) => handleInquiryStatus(inq.id, e.target.value)}
                        className="rounded-xl border border-[#E5E5E0] bg-white px-3.5 py-2 text-xs font-semibold text-[#141414] focus:border-[#C5A059] focus:outline-none"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="mx-auto max-w-3xl space-y-6">
              <div className="rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#141414]">
                  Company &amp; Portal Settings
                </h2>
                <p className="mt-1 text-sm text-[#5C5C58]">
                  Current brand and contact details configured in the application.
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#F8F7F4] p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                      Company Name
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#141414]">
                      {COMPANY_CONFIG.name}
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[#F8F7F4] p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                      Phone Number
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#141414]">
                      {COMPANY_CONFIG.phoneDisplay}
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[#F8F7F4] p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                      WhatsApp
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#141414]">
                      {COMPANY_CONFIG.whatsappDisplay}
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[#F8F7F4] p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                      Email
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#141414]">
                      {COMPANY_CONFIG.emailDisplay}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
