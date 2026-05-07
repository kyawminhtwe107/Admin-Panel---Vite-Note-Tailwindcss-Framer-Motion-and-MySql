import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode
} from "react";

type Language = "en" | "th";

type TranslationValue = string | string[];

const storageKey = "bec_language";

const translations: Record<Language, Record<string, TranslationValue>> = {
  en: {
    "app.name": "BEC Admin",
    "nav.dashboard": "Dashboard",
    "nav.account": "Account",
    "nav.users": "Users",
    "nav.roles": "Roles",
    "nav.permissions": "Permissions",
    "page.dashboard": "Authorization Dashboard",
    "page.users": "Users",
    "page.roles": "Roles",
    "page.permissions": "Permissions",
    "page.dashboard.description":
      "A Laratrust-style administration panel for managing access across users, roles, and permissions.",
    "page.users.description":
      "Create and manage admin-panel users and assign them to authorization roles.",
    "page.roles.description":
      "Manage Laratrust-style roles and connect them to permission bundles.",
    "page.permissions.description":
      "Create and maintain the granular permission keys used by the role system.",
    "card.authStack": "Auth stack",
    "card.authorization": "Authorization",
    "card.database": "Database",
    "profile.role": "Account Role",
    "profile.logout": "Logout",
    "profile.fallbackName": "Admin User",
    "profile.fallbackEmail": "admin@beczenithplace.com",
    "theme.light": "Light mode",
    "theme.dark": "Dark mode",
    "lang.english": "EN",
    "lang.thai": "TH",
    "login.access": "Admin Access",
    "login.title": "BEC Zenith Place",
    "login.description": "Sign in to manage users, roles, and permissions.",
    "login.email": "Email",
    "login.password": "Password",
    "login.showPassword": "Show password",
    "login.hidePassword": "Hide password",
    "login.submit": "Login",
    "login.submitting": "Signing in...",
    "form.save": "Save",
    "users.create": "Create user",
    "users.createTitle": "Add New User",
    "users.createSubmit": "Create User",
    "users.name": "Name",
    "users.email": "Email",
    "users.password": "Password",
    "users.roles": "Roles",
    "users.rolesHelp": "Select one or more roles for this user.",
    "users.headers": ["Name", "Email", "Created At", "Actions"],
    "users.edit": "Edit",
    "users.editModal": "Edit user",
    "users.editTitle": "Update User",
    "users.delete": "Delete",
    "users.updateSubmit": "Update User",
    "users.saving": "Saving...",
    "users.saveError": "Unable to save the user.",
    "users.prompt.name": "User name",
    "users.prompt.email": "User email",
    "roles.create": "Create role",
    "roles.createTitle": "Add New Role",
    "roles.createSubmit": "Create Role",
    "roles.name": "Name",
    "roles.displayName": "Display Name",
    "roles.description": "Description",
    "roles.permissions": "Permissions",
    "roles.permissionsHelp": "Select one or more permissions for this role.",
    "roles.permissionsSelectAll": "Select all",
    "roles.permissionsClearAll": "Clear all",
    "roles.permissionsGroup": "Group select",
    "roles.headers": ["Name", "Display Name", "Description", "Actions"],
    "roles.edit": "Edit",
    "roles.editModal": "Edit role",
    "roles.editTitle": "Update Role",
    "roles.delete": "Delete",
    "roles.updateSubmit": "Update Role",
    "roles.saving": "Saving...",
    "roles.saveError": "Unable to save the role.",
    "roles.prompt.name": "Role name",
    "roles.prompt.displayName": "Display name",
    "roles.prompt.description": "Description",
    "permissions.create": "Create permission",
    "permissions.createTitle": "Add Permission Group",
    "permissions.createSubmit": "Create Permissions",
    "permissions.name": "Name",
    "permissions.displayName": "Display Name",
    "permissions.description": "Description",
    "permissions.createHelp":
      "Creating one permission group will generate Read, Create, Update, and Delete permissions automatically.",
    "permissions.filterName": "Filter by name",
    "permissions.filterPlaceholder": "Search permission name",
    "permissions.filterClear": "Clear filter",
    "permissions.headers": ["Name", "Display Name", "Description", "Actions"],
    "permissions.edit": "Edit",
    "permissions.editModal": "Edit permission",
    "permissions.editTitle": "Update Permission",
    "permissions.delete": "Delete",
    "permissions.updateSubmit": "Update Permission",
    "permissions.saving": "Saving...",
    "permissions.saveError": "Unable to save the permission.",
    "permissions.prompt.name": "Permission name",
    "permissions.prompt.displayName": "Display name",
    "permissions.prompt.description": "Description",
    "modal.cancel": "Cancel",
    "modal.close": "Close"
  },
  th: {
    "app.name": "BEC แอดมิน",
    "nav.dashboard": "แดชบอร์ด",
    "nav.account": "บัญชี",
    "nav.users": "ผู้ใช้",
    "nav.roles": "บทบาท",
    "nav.permissions": "สิทธิ์",
    "page.dashboard": "แดชบอร์ดสิทธิ์การใช้งาน",
    "page.users": "ผู้ใช้",
    "page.roles": "บทบาท",
    "page.permissions": "สิทธิ์",
    "page.dashboard.description":
      "แผงควบคุมรูปแบบ Laratrust สำหรับจัดการการเข้าถึงของผู้ใช้ บทบาท และสิทธิ์ต่าง ๆ",
    "page.users.description":
      "สร้างและจัดการผู้ใช้ในแผงผู้ดูแล พร้อมกำหนดบทบาทสิทธิ์ให้ผู้ใช้แต่ละคน",
    "page.roles.description":
      "จัดการบทบาทแบบ Laratrust และเชื่อมโยงกับชุดสิทธิ์ที่เกี่ยวข้อง",
    "page.permissions.description":
      "สร้างและดูแลคีย์สิทธิ์แบบละเอียดที่ใช้ในระบบบทบาท",
    "card.authStack": "ระบบยืนยันตัวตน",
    "card.authorization": "การกำหนดสิทธิ์",
    "card.database": "ฐานข้อมูล",
    "profile.role": "บทบาทผู้ใช้งาน",
    "profile.logout": "ออกจากระบบ",
    "profile.fallbackName": "ผู้ดูแลระบบ",
    "profile.fallbackEmail": "admin@beczenithplace.com",
    "theme.light": "โหมดสว่าง",
    "theme.dark": "โหมดมืด",
    "lang.english": "EN",
    "lang.thai": "TH",
    "login.access": "เข้าสู่ระบบผู้ดูแล",
    "login.title": "BEC Zenith Place",
    "login.description": "เข้าสู่ระบบเพื่อจัดการผู้ใช้ บทบาท และสิทธิ์",
    "login.email": "อีเมล",
    "login.password": "รหัสผ่าน",
    "login.showPassword": "แสดงรหัสผ่าน",
    "login.hidePassword": "ซ่อนรหัสผ่าน",
    "login.submit": "เข้าสู่ระบบ",
    "login.submitting": "กำลังเข้าสู่ระบบ...",
    "form.save": "บันทึก",
    "users.create": "สร้างผู้ใช้",
    "users.createTitle": "เพิ่มผู้ใช้ใหม่",
    "users.createSubmit": "สร้างผู้ใช้",
    "users.name": "ชื่อ",
    "users.email": "อีเมล",
    "users.password": "รหัสผ่าน",
    "users.roles": "บทบาท",
    "users.rolesHelp": "เลือกหนึ่งหรือหลายบทบาทสำหรับผู้ใช้นี้",
    "users.headers": ["ชื่อ", "อีเมล", "วันที่สร้าง", "การทำงาน"],
    "users.edit": "แก้ไข",
    "users.editModal": "แก้ไขผู้ใช้",
    "users.editTitle": "อัปเดตผู้ใช้",
    "users.delete": "ลบ",
    "users.updateSubmit": "อัปเดตผู้ใช้",
    "users.saving": "กำลังบันทึก...",
    "users.saveError": "ไม่สามารถบันทึกผู้ใช้ได้",
    "users.prompt.name": "ชื่อผู้ใช้",
    "users.prompt.email": "อีเมลผู้ใช้",
    "roles.create": "สร้างบทบาท",
    "roles.createTitle": "เพิ่มบทบาทใหม่",
    "roles.createSubmit": "สร้างบทบาท",
    "roles.name": "ชื่อ",
    "roles.displayName": "ชื่อที่แสดง",
    "roles.description": "คำอธิบาย",
    "roles.permissions": "สิทธิ์",
    "roles.permissionsHelp": "เลือกหนึ่งหรือหลายสิทธิ์สำหรับบทบาทนี้",
    "roles.permissionsSelectAll": "เลือกทั้งหมด",
    "roles.permissionsClearAll": "ล้างทั้งหมด",
    "roles.permissionsGroup": "เลือกตามกลุ่ม",
    "roles.headers": ["ชื่อ", "ชื่อที่แสดง", "คำอธิบาย", "การทำงาน"],
    "roles.edit": "แก้ไข",
    "roles.editModal": "แก้ไขบทบาท",
    "roles.editTitle": "อัปเดตบทบาท",
    "roles.delete": "ลบ",
    "roles.updateSubmit": "อัปเดตบทบาท",
    "roles.saving": "กำลังบันทึก...",
    "roles.saveError": "ไม่สามารถบันทึกบทบาทได้",
    "roles.prompt.name": "ชื่อบทบาท",
    "roles.prompt.displayName": "ชื่อที่แสดง",
    "roles.prompt.description": "คำอธิบาย",
    "permissions.create": "สร้างสิทธิ์",
    "permissions.createTitle": "เพิ่มกลุ่มสิทธิ์",
    "permissions.createSubmit": "สร้างสิทธิ์",
    "permissions.name": "ชื่อ",
    "permissions.displayName": "ชื่อที่แสดง",
    "permissions.description": "คำอธิบาย",
    "permissions.createHelp":
      "เมื่อสร้างหนึ่งกลุ่มสิทธิ์ ระบบจะสร้าง Read, Create, Update และ Delete ให้อัตโนมัติ",
    "permissions.filterName": "กรองตามชื่อ",
    "permissions.filterPlaceholder": "ค้นหาชื่อสิทธิ์",
    "permissions.filterClear": "ล้างตัวกรอง",
    "permissions.headers": ["ชื่อ", "ชื่อที่แสดง", "คำอธิบาย", "การทำงาน"],
    "permissions.edit": "แก้ไข",
    "permissions.editModal": "แก้ไขสิทธิ์",
    "permissions.editTitle": "อัปเดตสิทธิ์",
    "permissions.delete": "ลบ",
    "permissions.updateSubmit": "อัปเดตสิทธิ์",
    "permissions.saving": "กำลังบันทึก...",
    "permissions.saveError": "ไม่สามารถบันทึกสิทธิ์ได้",
    "permissions.prompt.name": "ชื่อสิทธิ์",
    "permissions.prompt.displayName": "ชื่อที่แสดง",
    "permissions.prompt.description": "คำอธิบาย",
    "modal.cancel": "ยกเลิก",
    "modal.close": "ปิด"
  }
};

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  tList: (key: string) => string[];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return "en";
  }

  const storedLanguage = localStorage.getItem(storageKey);
  return storedLanguage === "th" ? "th" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (value: Language) => {
    setLanguageState(value);
    localStorage.setItem(storageKey, value);
  };

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (key) => {
        const value = translations[language][key];
        return typeof value === "string" ? value : key;
      },
      tList: (key) => {
        const value = translations[language][key];
        return Array.isArray(value) ? value : [];
      }
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
