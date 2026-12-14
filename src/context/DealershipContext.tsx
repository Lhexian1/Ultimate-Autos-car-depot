import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isFirebaseConfigured,
  storage,
  testConnection,
} from '../lib/firebase';
import { DEMO_VEHICLES, INITIAL_DEMO_ENQUIRIES, INITIAL_SITE_CONTENT } from '../data/seedData';
import {
  OperationType,
  type Enquiry,
  type EnquiryStatus,
  type SiteContent,
  type Vehicle,
} from '../types/dealership';

const STORAGE_KEYS = {
  vehicles: 'ua_ng_vehicles_v2',
  enquiries: 'ua_ng_enquiries_v2',
  siteContent: 'ua_ng_content_v2',
  wishlist: 'ua_ng_wishlist_v1',
  compare: 'ua_ng_compare_v1',
  demoAdmin: 'ua_ng_local_admin_v2',
};

const BOOTSTRAPPED_ADMIN_EMAIL = 'alexanderdivine441@gmail.com';

function serializeTimestamp(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export interface NewEnquiryInput {
  type: Enquiry['type'];
  fullName: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  preferredMake?: string;
  preferredModel?: string;
  condition?: string;
  preferredYear?: string;
  budgetRange?: string;
  vehicleId?: string;
  vehicleTitle?: string;
  message?: string;
  consent: boolean;
}

interface DealershipContextValue {
  vehicles: Vehicle[];
  enquiries: Enquiry[];
  siteContent: SiteContent;
  loading: boolean;
  firebaseReady: boolean;
  firebaseConnected: boolean;
  usingDemoInventory: boolean;
  authReady: boolean;
  user: User | null;
  isAdminUser: boolean;
  demoAdminActive: boolean;
  wishlistIds: string[];
  compareIds: string[];
  toggleWishlist: (vehicleId: string) => void;
  removeFromWishlist: (vehicleId: string) => void;
  toggleCompare: (vehicleId: string) => { added: boolean; limitReached?: boolean };
  clearCompare: () => void;
  submitEnquiry: (input: NewEnquiryInput) => Promise<{ id: string; mode: 'firestore' | 'local-demo' }>;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  enableDemoAdmin: () => void;
  disableDemoAdmin: () => void;
  saveVehicle: (vehicle: Omit<Vehicle, 'createdAt' | 'updatedAt'> & { createdAt?: string }) => Promise<'firestore' | 'local-demo'>;
  deleteVehicle: (vehicleId: string) => Promise<void>;
  updateEnquiryRecord: (enquiryId: string, status: EnquiryStatus, internalNotes: string) => Promise<void>;
  deleteEnquiryRecord: (enquiryId: string) => Promise<void>;
  saveSiteContent: (content: Omit<SiteContent, 'updatedAt'>) => Promise<'firestore' | 'local-demo'>;
  importVehiclesBatch: (items: Array<Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'>>) => Promise<number>;
  uploadVehicleImageFile: (file: File) => Promise<string>;
  seedDemoToFirestore: () => Promise<number>;
  refreshData: () => Promise<void>;
}

const DealershipContext = createContext<DealershipContextValue | undefined>(undefined);

export function DealershipProvider({ children }: { children: React.ReactNode }) {
  const [firestoreVehicles, setFirestoreVehicles] = useState<Vehicle[]>([]);
  const [localVehicles, setLocalVehicles] = useState<Vehicle[]>(() =>
    readLocal<Vehicle[]>(STORAGE_KEYS.vehicles, DEMO_VEHICLES)
  );
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() =>
    readLocal<Enquiry[]>(STORAGE_KEYS.enquiries, INITIAL_DEMO_ENQUIRIES)
  );
  const [siteContent, setSiteContent] = useState<SiteContent>(() =>
    readLocal<SiteContent>(STORAGE_KEYS.siteContent, INITIAL_SITE_CONTENT)
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readLocal<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readLocal<string[]>(STORAGE_KEYS.compare, [])
  );
  const [demoAdminActive, setDemoAdminActive] = useState<boolean>(() =>
    readLocal<boolean>(STORAGE_KEYS.demoAdmin, false)
  );

  const [loading, setLoading] = useState(true);
  const [firebaseConnected, setFirebaseConnected] = useState(false);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [user, setUser] = useState<User | null>(null);
  const [isAdminDocVerified, setIsAdminDocVerified] = useState(false);

  const isAdminUser = useMemo(() => {
    if (!user || !user.emailVerified) return false;
    if (user.email === BOOTSTRAPPED_ADMIN_EMAIL) return true;
    return isAdminDocVerified;
  }, [user, isAdminDocVerified]);

  const loadPublicFirestoreData = async () => {
    if (!db) {
      setLoading(false);
      return;
    }
    try {
      const connected = await testConnection();
      setFirebaseConnected(connected);

      const vQuery = query(collection(db, 'vehicles'), orderBy('createdAt', 'desc'), limit(100));
      const vSnap = await getDocs(vQuery);
      const loadedVehicles: Vehicle[] = vSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          listingRef: String(data.listingRef || d.id),
          make: String(data.make || ''),
          model: String(data.model || ''),
          year: Number(data.year || 2020),
          condition: data.condition === 'Locally Used' ? 'Locally Used' : 'Foreign Used',
          bodyType: data.bodyType || 'Sedan',
          isLuxury: Boolean(data.isLuxury),
          priceNgn: Number(data.priceNgn || 0),
          mileageKm: Number(data.mileageKm || 0),
          transmission: data.transmission || 'Automatic',
          fuelType: data.fuelType || 'Petrol',
          engineCapacity: String(data.engineCapacity || ''),
          exteriorColor: String(data.exteriorColor || ''),
          interiorColor: String(data.interiorColor || ''),
          description: String(data.description || ''),
          images: Array.isArray(data.images) ? data.images.map(String) : [],
          status: data.status === 'Sold' ? 'Sold' : 'Available',
          featured: Boolean(data.featured),
          isDemo: Boolean(data.isDemo),
          createdAt: serializeTimestamp(data.createdAt),
          updatedAt: serializeTimestamp(data.updatedAt),
        };
      });
      setFirestoreVehicles(loadedVehicles);

      const contentDoc = await getDoc(doc(db, 'site_content', 'main'));
      if (contentDoc.exists()) {
        const c = contentDoc.data();
        setSiteContent({
          announcementText: String(c.announcementText || INITIAL_SITE_CONTENT.announcementText),
          heroHeadline: String(c.heroHeadline || INITIAL_SITE_CONTENT.heroHeadline),
          heroDescription: String(c.heroDescription || INITIAL_SITE_CONTENT.heroDescription),
          businessDescription: String(c.businessDescription || INITIAL_SITE_CONTENT.businessDescription),
          phone: String(c.phone || INITIAL_SITE_CONTENT.phone),
          whatsapp: String(c.whatsapp || INITIAL_SITE_CONTENT.whatsapp),
          location: String(c.location || INITIAL_SITE_CONTENT.location),
          sundayHours: String(c.sundayHours || INITIAL_SITE_CONTENT.sundayHours),
          googleRating: Number(c.googleRating ?? INITIAL_SITE_CONTENT.googleRating),
          googleReviewCount: Number(c.googleReviewCount ?? INITIAL_SITE_CONTENT.googleReviewCount),
          googleReviewsUrl: c.googleReviewsUrl ? String(c.googleReviewsUrl) : '',
          faqs: Array.isArray(c.faqs) ? c.faqs : INITIAL_SITE_CONTENT.faqs,
          reviews: Array.isArray(c.reviews) ? c.reviews : INITIAL_SITE_CONTENT.reviews,
          updatedAt: serializeTimestamp(c.updatedAt),
        });
      }
    } catch {
      // Public fallback remains available via DEMO_VEHICLES and INITIAL_SITE_CONTENT
    } finally {
      setLoading(false);
    }
  };

  const loadAdminEnquiries = async () => {
    if (!db || !isAdminUser) return;
    const path = 'enquiries';
    try {
      const eQuery = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
      const eSnap = await getDocs(eQuery);
      const list: Enquiry[] = eSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          type: data.type || 'contact',
          fullName: String(data.fullName || ''),
          phone: String(data.phone || ''),
          whatsapp: data.whatsapp ? String(data.whatsapp) : '',
          email: data.email ? String(data.email) : '',
          preferredMake: data.preferredMake ? String(data.preferredMake) : '',
          preferredModel: data.preferredModel ? String(data.preferredModel) : '',
          condition: data.condition ? String(data.condition) : '',
          preferredYear: data.preferredYear ? String(data.preferredYear) : '',
          budgetRange: data.budgetRange ? String(data.budgetRange) : '',
          vehicleId: data.vehicleId ? String(data.vehicleId) : '',
          vehicleTitle: data.vehicleTitle ? String(data.vehicleTitle) : '',
          message: data.message ? String(data.message) : '',
          consent: Boolean(data.consent),
          status: (data.status as EnquiryStatus) || 'New',
          internalNotes: String(data.internalNotes || ''),
          createdAt: serializeTimestamp(data.createdAt),
          updatedAt: serializeTimestamp(data.updatedAt),
          storageMode: 'firestore',
        };
      });
      setEnquiries(list);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  useEffect(() => {
    void loadPublicFirestoreData();
  }, []);

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser && db && nextUser.email !== BOOTSTRAPPED_ADMIN_EMAIL) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
          setIsAdminDocVerified(adminSnap.exists());
        } catch {
          setIsAdminDocVerified(false);
        }
      } else {
        setIsAdminDocVerified(false);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (authReady && isAdminUser) {
      void loadAdminEnquiries();
    }
  }, [authReady, isAdminUser]);

  const usingDemoInventory = firestoreVehicles.length === 0;
  const vehicles = useMemo(() => {
    return firestoreVehicles.length > 0 ? firestoreVehicles : localVehicles;
  }, [firestoreVehicles, localVehicles]);

  const toggleWishlist = (vehicleId: string) => {
    setWishlistIds((prev) => {
      const next = prev.includes(vehicleId)
        ? prev.filter((id) => id !== vehicleId)
        : [...prev, vehicleId];
      writeLocal(STORAGE_KEYS.wishlist, next);
      return next;
    });
  };

  const removeFromWishlist = (vehicleId: string) => {
    setWishlistIds((prev) => {
      const next = prev.filter((id) => id !== vehicleId);
      writeLocal(STORAGE_KEYS.wishlist, next);
      return next;
    });
  };

  const toggleCompare = (vehicleId: string): { added: boolean; limitReached?: boolean } => {
    if (compareIds.includes(vehicleId)) {
      const next = compareIds.filter((id) => id !== vehicleId);
      setCompareIds(next);
      writeLocal(STORAGE_KEYS.compare, next);
      return { added: false };
    }
    if (compareIds.length >= 3) {
      return { added: false, limitReached: true };
    }
    const next = [...compareIds, vehicleId];
    setCompareIds(next);
    writeLocal(STORAGE_KEYS.compare, next);
    return { added: true };
  };

  const clearCompare = () => {
    setCompareIds([]);
    writeLocal(STORAGE_KEYS.compare, []);
  };

  const submitEnquiry = async (
    input: NewEnquiryInput
  ): Promise<{ id: string; mode: 'firestore' | 'local-demo' }> => {
    const id = `enq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const nowIso = new Date().toISOString();

    const localRecord: Enquiry = {
      id,
      type: input.type,
      fullName: input.fullName.trim().slice(0, 100),
      phone: input.phone.trim().slice(0, 30),
      whatsapp: input.whatsapp?.trim().slice(0, 30) || '',
      email: input.email?.trim().slice(0, 120) || '',
      preferredMake: input.preferredMake?.trim().slice(0, 60) || '',
      preferredModel: input.preferredModel?.trim().slice(0, 80) || '',
      condition: input.condition?.trim().slice(0, 30) || '',
      preferredYear: input.preferredYear?.trim().slice(0, 20) || '',
      budgetRange: input.budgetRange?.trim().slice(0, 60) || '',
      vehicleId: input.vehicleId?.trim().slice(0, 128) || '',
      vehicleTitle: input.vehicleTitle?.trim().slice(0, 160) || '',
      message: input.message?.trim().slice(0, 2000) || '',
      consent: true,
      status: 'New',
      internalNotes: '',
      createdAt: nowIso,
      updatedAt: nowIso,
      storageMode: 'local-demo',
    };

    if (db && firebaseConnected && !demoAdminActive) {
      const path = `enquiries/${id}`;
      try {
        const payload: Record<string, unknown> = {
          type: localRecord.type,
          fullName: localRecord.fullName,
          phone: localRecord.phone,
          consent: true,
          status: 'New',
          internalNotes: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (localRecord.whatsapp) payload.whatsapp = localRecord.whatsapp;
        if (localRecord.email) payload.email = localRecord.email;
        if (localRecord.preferredMake) payload.preferredMake = localRecord.preferredMake;
        if (localRecord.preferredModel) payload.preferredModel = localRecord.preferredModel;
        if (localRecord.condition) payload.condition = localRecord.condition;
        if (localRecord.preferredYear) payload.preferredYear = localRecord.preferredYear;
        if (localRecord.budgetRange) payload.budgetRange = localRecord.budgetRange;
        if (localRecord.vehicleId) payload.vehicleId = localRecord.vehicleId;
        if (localRecord.vehicleTitle) payload.vehicleTitle = localRecord.vehicleTitle;
        if (localRecord.message) payload.message = localRecord.message;

        await setDoc(doc(db, 'enquiries', id), payload);
        if (isAdminUser) {
          setEnquiries((prev) => [{ ...localRecord, storageMode: 'firestore' }, ...prev]);
        }
        return { id, mode: 'firestore' };
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    }

    setEnquiries((prev) => {
      const next = [localRecord, ...prev];
      writeLocal(STORAGE_KEYS.enquiries, next);
      return next;
    });
    return { id, mode: 'local-demo' };
  };

  const signInAdmin = async () => {
    if (!auth) return;
    await signInWithPopup(auth, googleProvider);
  };

  const signOutAdmin = async () => {
    if (auth) {
      await signOut(auth);
    }
  };

  const enableDemoAdmin = () => {
    setDemoAdminActive(true);
    writeLocal(STORAGE_KEYS.demoAdmin, true);
  };

  const disableDemoAdmin = () => {
    setDemoAdminActive(false);
    writeLocal(STORAGE_KEYS.demoAdmin, false);
  };

  const saveVehicle = async (
    vehicle: Omit<Vehicle, 'createdAt' | 'updatedAt'> & { createdAt?: string }
  ): Promise<'firestore' | 'local-demo'> => {
    const nowIso = new Date().toISOString();
    const cleanVehicle: Vehicle = {
      ...vehicle,
      listingRef: vehicle.listingRef.trim(),
      make: vehicle.make.trim(),
      model: vehicle.model.trim(),
      engineCapacity: vehicle.engineCapacity.trim() || 'N/A',
      exteriorColor: vehicle.exteriorColor.trim() || 'N/A',
      interiorColor: vehicle.interiorColor.trim() || 'N/A',
      description: vehicle.description.trim().slice(0, 2000),
      images: vehicle.images.slice(0, 10),
      createdAt: vehicle.createdAt || nowIso,
      updatedAt: nowIso,
    };

    if (db && isAdminUser) {
      const isExisting = firestoreVehicles.some((v) => v.id === cleanVehicle.id);
      const path = `vehicles/${cleanVehicle.id}`;
      try {
        if (isExisting) {
          await updateDoc(doc(db, 'vehicles', cleanVehicle.id), {
            listingRef: cleanVehicle.listingRef,
            make: cleanVehicle.make,
            model: cleanVehicle.model,
            year: cleanVehicle.year,
            condition: cleanVehicle.condition,
            bodyType: cleanVehicle.bodyType,
            isLuxury: cleanVehicle.isLuxury,
            priceNgn: cleanVehicle.priceNgn,
            mileageKm: cleanVehicle.mileageKm,
            transmission: cleanVehicle.transmission,
            fuelType: cleanVehicle.fuelType,
            engineCapacity: cleanVehicle.engineCapacity,
            exteriorColor: cleanVehicle.exteriorColor,
            interiorColor: cleanVehicle.interiorColor,
            description: cleanVehicle.description,
            images: cleanVehicle.images,
            status: cleanVehicle.status,
            featured: cleanVehicle.featured,
            isDemo: cleanVehicle.isDemo,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(doc(db, 'vehicles', cleanVehicle.id), {
            listingRef: cleanVehicle.listingRef,
            make: cleanVehicle.make,
            model: cleanVehicle.model,
            year: cleanVehicle.year,
            condition: cleanVehicle.condition,
            bodyType: cleanVehicle.bodyType,
            isLuxury: cleanVehicle.isLuxury,
            priceNgn: cleanVehicle.priceNgn,
            mileageKm: cleanVehicle.mileageKm,
            transmission: cleanVehicle.transmission,
            fuelType: cleanVehicle.fuelType,
            engineCapacity: cleanVehicle.engineCapacity,
            exteriorColor: cleanVehicle.exteriorColor,
            interiorColor: cleanVehicle.interiorColor,
            description: cleanVehicle.description,
            images: cleanVehicle.images,
            status: cleanVehicle.status,
            featured: cleanVehicle.featured,
            isDemo: cleanVehicle.isDemo,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        await loadPublicFirestoreData();
        return 'firestore';
      } catch (error) {
        handleFirestoreError(error, isExisting ? OperationType.UPDATE : OperationType.CREATE, path);
      }
    }

    setLocalVehicles((prev) => {
      const exists = prev.some((v) => v.id === cleanVehicle.id);
      const next = exists
        ? prev.map((v) => (v.id === cleanVehicle.id ? cleanVehicle : v))
        : [cleanVehicle, ...prev];
      writeLocal(STORAGE_KEYS.vehicles, next);
      return next;
    });
    return 'local-demo';
  };

  const deleteVehicle = async (vehicleId: string) => {
    if (db && isAdminUser && firestoreVehicles.some((v) => v.id === vehicleId)) {
      const path = `vehicles/${vehicleId}`;
      try {
        await deleteDoc(doc(db, 'vehicles', vehicleId));
        await loadPublicFirestoreData();
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    }

    setLocalVehicles((prev) => {
      const next = prev.filter((v) => v.id !== vehicleId);
      writeLocal(STORAGE_KEYS.vehicles, next);
      return next;
    });
  };

  const updateEnquiryRecord = async (
    enquiryId: string,
    status: EnquiryStatus,
    internalNotes: string
  ) => {
    const cleanNotes = internalNotes.slice(0, 2000);
    if (db && isAdminUser) {
      const path = `enquiries/${enquiryId}`;
      try {
        await updateDoc(doc(db, 'enquiries', enquiryId), {
          status,
          internalNotes: cleanNotes,
          updatedAt: serverTimestamp(),
        });
        setEnquiries((prev) =>
          prev.map((e) =>
            e.id === enquiryId
              ? { ...e, status, internalNotes: cleanNotes, updatedAt: new Date().toISOString() }
              : e
          )
        );
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    }

    setEnquiries((prev) => {
      const next = prev.map((e) =>
        e.id === enquiryId
          ? { ...e, status, internalNotes: cleanNotes, updatedAt: new Date().toISOString() }
          : e
      );
      writeLocal(STORAGE_KEYS.enquiries, next);
      return next;
    });
  };

  const deleteEnquiryRecord = async (enquiryId: string) => {
    if (db && isAdminUser) {
      const path = `enquiries/${enquiryId}`;
      try {
        await deleteDoc(doc(db, 'enquiries', enquiryId));
        setEnquiries((prev) => prev.filter((e) => e.id !== enquiryId));
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    }

    setEnquiries((prev) => {
      const next = prev.filter((e) => e.id !== enquiryId);
      writeLocal(STORAGE_KEYS.enquiries, next);
      return next;
    });
  };

  const saveSiteContent = async (
    content: Omit<SiteContent, 'updatedAt'>
  ): Promise<'firestore' | 'local-demo'> => {
    const updated: SiteContent = {
      ...content,
      updatedAt: new Date().toISOString(),
    };

    if (db && isAdminUser) {
      const path = 'site_content/main';
      try {
        await setDoc(doc(db, 'site_content', 'main'), {
          ...content,
          updatedAt: serverTimestamp(),
        });
        setSiteContent(updated);
        return 'firestore';
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    }

    setSiteContent(updated);
    writeLocal(STORAGE_KEYS.siteContent, updated);
    return 'local-demo';
  };

  const importVehiclesBatch = async (
    items: Array<Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<number> => {
    let count = 0;
    for (const item of items) {
      const id = `veh_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      await saveVehicle({ ...item, id });
      count += 1;
    }
    return count;
  };

  const uploadVehicleImageFile = async (file: File): Promise<string> => {
    if (storage && isAdminUser) {
      try {
        const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const storageRef = ref(storage, `vehicles/${Date.now()}_${cleanName}`);
        await uploadBytes(storageRef, file);
        const url = await getDownloadURL(storageRef);
        return url;
      } catch {
        // Fallback to local object/data URL preview if Storage bucket rules aren't provisioned
      }
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Could not read file.'));
        }
      };
      reader.onerror = () => reject(new Error('File read error.'));
      reader.readAsDataURL(file);
    });
  };

  const seedDemoToFirestore = async (): Promise<number> => {
    if (!db || !isAdminUser) return 0;
    let count = 0;
    for (const demo of DEMO_VEHICLES) {
      await setDoc(doc(db, 'vehicles', demo.id), {
        listingRef: demo.listingRef,
        make: demo.make,
        model: demo.model,
        year: demo.year,
        condition: demo.condition,
        bodyType: demo.bodyType,
        isLuxury: demo.isLuxury,
        priceNgn: demo.priceNgn,
        mileageKm: demo.mileageKm,
        transmission: demo.transmission,
        fuelType: demo.fuelType,
        engineCapacity: demo.engineCapacity,
        exteriorColor: demo.exteriorColor,
        interiorColor: demo.interiorColor,
        description: demo.description,
        images: demo.images,
        status: demo.status,
        featured: demo.featured,
        isDemo: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      count += 1;
    }
    await loadPublicFirestoreData();
    return count;
  };

  const refreshData = async () => {
    await loadPublicFirestoreData();
    if (isAdminUser) {
      await loadAdminEnquiries();
    }
  };

  return (
    <DealershipContext.Provider
      value={{
        vehicles,
        enquiries,
        siteContent,
        loading,
        firebaseReady: isFirebaseConfigured,
        firebaseConnected,
        usingDemoInventory,
        authReady,
        user,
        isAdminUser,
        demoAdminActive,
        wishlistIds,
        compareIds,
        toggleWishlist,
        removeFromWishlist,
        toggleCompare,
        clearCompare,
        submitEnquiry,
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
        refreshData,
      }}
    >
      {children}
    </DealershipContext.Provider>
  );
}

export function useDealership() {
  const ctx = useContext(DealershipContext);
  if (!ctx) {
    throw new Error('useDealership must be used inside DealershipProvider');
  }
  return ctx;
}
